from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class CityBase(BaseModel):
    name: str
    latitude: float
    longitude: float
    country: Optional[str] = None
    admin: Optional[str] = None


class CityCreate(CityBase):
    pass


class City(CityBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class HistoryBase(BaseModel):
    city_name: str
    latitude: float
    longitude: float
    country: Optional[str] = None
    admin: Optional[str] = None


class HistoryCreate(HistoryBase):
    pass


class History(HistoryBase):
    id: int
    queried_at: datetime

    class Config:
        from_attributes = True


class WeatherResponse(BaseModel):
    city: str
    country: Optional[str] = None
    admin: Optional[str] = None
    temperature: float
    apparent_temperature: float
    humidity: int
    wind_speed: float
    wind_direction: int
    pressure: float
    weather_code: int
    weather_desc: str
    weather_icon: str
    uv_index: float
    temp_min: float
    temp_max: float
    datetime: str
    forecast: list


class LocationResponse(BaseModel):
    city: str
    country: str
    region: str
    latitude: float
    longitude: float
