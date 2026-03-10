from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, date
import httpx

from models import City, CityCreate, History, HistoryCreate, WeatherResponse, LocationResponse
from database import get_db, init_db

# 天气缓存：键为 "lat_lon"，值为 {"date": "2024-01-01", "data": {...}}
weather_cache: dict = {}
# IP定位缓存：值为 {"date": "2024-01-01", "data": {...}}
location_cache: dict = {}

app = FastAPI(title="像素天气预报 API", version="1.0.0")

# CORS配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 天气代码映射（WMO代码）
WEATHER_CODE_MAP = {
    0: {"desc": "晴朗", "icon": "☀️"},
    1: {"desc": "大部晴朗", "icon": "🌤️"},
    2: {"desc": "局部多云", "icon": "⛅"},
    3: {"desc": "多云", "icon": "☁️"},
    45: {"desc": "雾", "icon": "🌫️"},
    48: {"desc": "雾凇", "icon": "🌫️"},
    51: {"desc": "小毛毛雨", "icon": "🌦️"},
    53: {"desc": "中毛毛雨", "icon": "🌦️"},
    55: {"desc": "大毛毛雨", "icon": "🌧️"},
    56: {"desc": "冻毛毛雨", "icon": "🌨️"},
    57: {"desc": "强冻毛毛雨", "icon": "🌨️"},
    61: {"desc": "小雨", "icon": "🌦️"},
    63: {"desc": "中雨", "icon": "🌧️"},
    65: {"desc": "大雨", "icon": "🌧️"},
    66: {"desc": "冻雨", "icon": "🌨️"},
    67: {"desc": "强冻雨", "icon": "🌨️"},
    71: {"desc": "小雪", "icon": "🌨️"},
    73: {"desc": "中雪", "icon": "❄️"},
    75: {"desc": "大雪", "icon": "❄️"},
    77: {"desc": "雪粒", "icon": "❄️"},
    80: {"desc": "小阵雨", "icon": "🌦️"},
    81: {"desc": "中阵雨", "icon": "🌧️"},
    82: {"desc": "大阵雨", "icon": "⛈️"},
    85: {"desc": "小阵雪", "icon": "🌨️"},
    86: {"desc": "大阵雪", "icon": "❄️"},
    95: {"desc": "雷暴", "icon": "⛈️"},
    96: {"desc": "雷暴伴小冰雹", "icon": "⛈️"},
    99: {"desc": "雷暴伴大冰雹", "icon": "⛈️"},
}


def get_weather_info(code: int) -> dict:
    return WEATHER_CODE_MAP.get(code, {"desc": "未知", "icon": "🌡️"})


@app.on_event("startup")
async def startup():
    await init_db()


@app.get("/api/location", response_model=LocationResponse)
async def get_location():
    """通过IP获取用户位置"""
    today = date.today().isoformat()

    # 检查缓存是否存在且未过期
    if location_cache.get("date") == today:
        return LocationResponse(**location_cache["data"])

    # 缓存不存在或已过期，请求外部API
    async with httpx.AsyncClient() as client:
        response = await client.get("http://ip-api.com/json/?lang=zh-CN", timeout=5.0)
        data = response.json()

        if data["status"] != "success":
            raise HTTPException(status_code=400, detail="IP定位失败")

        result = {
            "city": data["city"],
            "country": data["country"],
            "region": data["regionName"],
            "latitude": data["lat"],
            "longitude": data["lon"]
        }

        # 存入缓存
        location_cache["date"] = today
        location_cache["data"] = result

        return LocationResponse(**result)


@app.get("/api/geocode")
async def geocode(city: str):
    """搜索城市获取坐标"""
    async with httpx.AsyncClient() as client:
        response = await client.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            params={"name": city, "count": 5, "language": "zh", "format": "json"},
            timeout=5.0
        )
        data = response.json()

        if not data.get("results"):
            return {"results": []}

        return {
            "results": [
                {
                    "name": r["name"],
                    "latitude": r["latitude"],
                    "longitude": r["longitude"],
                    "country": r.get("country", ""),
                    "admin": r.get("admin1", "")
                }
                for r in data["results"]
            ]
        }


@app.get("/api/weather")
async def get_weather(lat: float, lon: float, city: str, country: str = "", admin: str = ""):
    """获取天气数据"""
    # 生成缓存键
    cache_key = f"{lat:.4f}_{lon:.4f}"
    today = date.today().isoformat()

    # 检查缓存是否存在且未过期
    if cache_key in weather_cache:
        cached = weather_cache[cache_key]
        if cached["date"] == today:
            # 缓存有效，直接返回（更新城市名称和查询时间）
            result = cached["data"].copy()
            result["city"] = city
            result["country"] = country
            result["admin"] = admin
            result["datetime"] = datetime.now().strftime("%Y年%m月%d日 %H:%M")
            return result

    # 缓存不存在或已过期，请求外部API
    async with httpx.AsyncClient() as client:
        response = await client.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": lat,
                "longitude": lon,
                "current": "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl",
                "daily": "weather_code,temperature_2m_max,temperature_2m_min,uv_index_max",
                "timezone": "auto",
                "forecast_days": 7
            },
            timeout=10.0
        )
        data = response.json()

    current = data["current"]
    daily = data["daily"]
    weather_info = get_weather_info(current["weather_code"])

    # 添加到历史记录
    async with get_db() as db:
        await db.execute(
            """INSERT INTO history (city_name, latitude, longitude, country, admin)
               VALUES (?, ?, ?, ?, ?)""",
            (city, lat, lon, country, admin)
        )
        await db.commit()

    # 构建预报数据
    forecast = []
    week_days = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"]
    for i, d_date in enumerate(daily["time"]):
        d = datetime.strptime(d_date, "%Y-%m-%d")
        forecast.append({
            "date": d_date,
            "day_name": "今天" if i == 0 else week_days[d.weekday()],
            "date_str": f"{d.month}月{d.day}日",
            "weather_code": daily["weather_code"][i],
            "weather_desc": get_weather_info(daily["weather_code"][i])["desc"],
            "weather_icon": get_weather_info(daily["weather_code"][i])["icon"],
            "temp_max": round(daily["temperature_2m_max"][i]),
            "temp_min": round(daily["temperature_2m_min"][i])
        })

    result = {
        "city": city,
        "country": country,
        "admin": admin,
        "latitude": lat,
        "longitude": lon,
        "temperature": round(current["temperature_2m"]),
        "apparent_temperature": round(current["apparent_temperature"]),
        "humidity": current["relative_humidity_2m"],
        "wind_speed": round(current["wind_speed_10m"]),
        "wind_direction": current["wind_direction_10m"],
        "pressure": round(current["pressure_msl"]),
        "weather_code": current["weather_code"],
        "weather_desc": weather_info["desc"],
        "weather_icon": weather_info["icon"],
        "uv_index": daily["uv_index_max"][0],
        "temp_min": round(daily["temperature_2m_min"][0]),
        "temp_max": round(daily["temperature_2m_max"][0]),
        "datetime": datetime.now().strftime("%Y年%m月%d日 %H:%M"),
        "forecast": forecast
    }

    # 存入缓存
    weather_cache[cache_key] = {"date": today, "data": result.copy()}

    return result


@app.get("/api/cities")
async def get_cities():
    """获取常用城市列表"""
    async with get_db() as db:
        cursor = await db.execute("SELECT * FROM cities ORDER BY created_at DESC")
        rows = await cursor.fetchall()
        return [dict(row) for row in rows]


@app.post("/api/cities")
async def add_city(city: CityCreate):
    """添加常用城市"""
    async with get_db() as db:
        # 检查是否已存在
        cursor = await db.execute(
            "SELECT id FROM cities WHERE name = ? AND latitude = ? AND longitude = ?",
            (city.name, city.latitude, city.longitude)
        )
        if await cursor.fetchone():
            raise HTTPException(status_code=400, detail="该城市已存在")

        await db.execute(
            """INSERT INTO cities (name, latitude, longitude, country, admin)
               VALUES (?, ?, ?, ?, ?)""",
            (city.name, city.latitude, city.longitude, city.country, city.admin)
        )
        await db.commit()
        return {"message": "添加成功"}


@app.delete("/api/cities/{city_id}")
async def delete_city(city_id: int):
    """删除常用城市"""
    async with get_db() as db:
        cursor = await db.execute("DELETE FROM cities WHERE id = ?", (city_id,))
        await db.commit()
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="城市不存在")
        return {"message": "删除成功"}


@app.get("/api/history")
async def get_history(limit: int = 10):
    """获取查询历史"""
    async with get_db() as db:
        cursor = await db.execute(
            """SELECT * FROM history
               GROUP BY city_name
               ORDER BY queried_at DESC
               LIMIT ?""",
            (limit,)
        )
        rows = await cursor.fetchall()
        return [dict(row) for row in rows]


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
