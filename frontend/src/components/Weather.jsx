import React from 'react';

// 风向转换
function getWindDirection(deg) {
  const directions = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'];
  return directions[Math.round(deg / 45) % 8];
}

function WeatherDisplay({ weather, onAddCity, isSaved }) {
  if (!weather) return null;

  const locationStr = weather.city +
    (weather.admin ? ', ' + weather.admin : '') +
    (weather.country && weather.country !== '中国' ? ', ' + weather.country : '');

  return (
    <>
      <div className="pixel-border current-weather">
        <div className="datetime">{weather.datetime}</div>
        <div className="city-name">
          📍 {locationStr}
          {!isSaved && (
            <button
              className="pixel-btn success add-city-btn"
              onClick={onAddCity}
              style={{ marginLeft: '10px', padding: '5px 10px', fontSize: '8px' }}
            >
              + 收藏
            </button>
          )}
        </div>

        <div className="weather-main">
          <div className="weather-icon">{weather.weather_icon}</div>
          <div>
            <div className="weather-temp">{weather.temperature}°C</div>
            <div className="weather-desc">{weather.weather_desc}</div>
            <div style={{ fontSize: '10px', color: '#888', marginTop: '5px' }}>
              体感温度: {weather.apparent_temperature}°C
            </div>
          </div>
        </div>

        <div className="weather-details">
          <div className="detail-item">
            <div className="icon">💧</div>
            <div className="label">湿度</div>
            <div className="value">{weather.humidity}%</div>
          </div>
          <div className="detail-item">
            <div className="icon">💨</div>
            <div className="label">风速</div>
            <div className="value">{weather.wind_speed} km/h</div>
          </div>
          <div className="detail-item">
            <div className="icon">🧭</div>
            <div className="label">风向</div>
            <div className="value">{getWindDirection(weather.wind_direction)}</div>
          </div>
          <div className="detail-item">
            <div className="icon">🌡️</div>
            <div className="label">气压</div>
            <div className="value">{weather.pressure} hPa</div>
          </div>
          <div className="detail-item">
            <div className="icon">☀️</div>
            <div className="label">UV指数</div>
            <div className="value">{weather.uv_index}</div>
          </div>
          <div className="detail-item">
            <div className="icon">📊</div>
            <div className="label">温度范围</div>
            <div className="value">{weather.temp_min}~{weather.temp_max}°</div>
          </div>
        </div>
      </div>

      <div className="pixel-border">
        <div className="forecast-title">📆 七日预报</div>
        <div className="forecast-grid">
          {weather.forecast.map((day, index) => (
            <div className="forecast-day" key={index}>
              <div className="day">{day.day_name}</div>
              <div className="date">{day.date_str}</div>
              <div className="icon">{day.weather_icon}</div>
              <div className="temps">
                <span className="high">{day.temp_max}°</span>
                <span style={{ color: '#555' }}> / </span>
                <span className="low">{day.temp_min}°</span>
              </div>
              <div style={{ fontSize: '8px', color: '#888', marginTop: '5px' }}>
                {day.weather_desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default WeatherDisplay;
