# 像素天气预报 Pixel Weather

一个像素复古风格的天气预报应用，前后端分离架构。

## 技术栈

- **后端**: Python FastAPI + SQLite
- **前端**: React
- **API**: Open-Meteo (天气数据) + IP-API (定位)

## 项目结构

```
cc_weather/
├── backend/
│   ├── main.py           # FastAPI 入口
│   ├── models.py         # 数据模型
│   ├── database.py       # 数据库配置
│   └── requirements.txt  # Python依赖
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.js
│   │   ├── components/
│   │   │   ├── Weather.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── styles.js
│   │   └── services/
│   │       └── api.js
│   ├── public/
│   └── package.json
└── README.md
```

## 功能

- 实时天气查询
- 七日天气预报
- IP自动定位
- 收藏常用城市
- 查询历史记录

## 快速开始

### 1. 启动后端

```bash
cd backend

# 安装依赖
pip install -r requirements.txt

# 启动服务
python main.py
```

后端运行在 http://localhost:8000

### 2. 启动前端

```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm start
```

前端运行在 http://localhost:3000

## API 文档

启动后端后访问 http://localhost:8000/docs 查看Swagger文档

### API 列表

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/location | IP定位 |
| GET | /api/geocode?city=xxx | 搜索城市 |
| GET | /api/weather | 获取天气 |
| GET | /api/cities | 获取收藏城市 |
| POST | /api/cities | 添加收藏城市 |
| DELETE | /api/cities/{id} | 删除收藏城市 |
| GET | /api/history | 获取查询历史 |

## License

MIT
# cc_weather
