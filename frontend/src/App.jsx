import React, { useState, useEffect, useCallback } from 'react';
import WeatherDisplay from './components/Weather';
import Sidebar from './components/Sidebar';
import { weatherApi } from './services/api';
import styles from './components/styles';

function App() {
  const [weather, setWeather] = useState(null);
  const [savedCities, setSavedCities] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // 加载常用城市和历史
  const loadSideData = useCallback(async () => {
    try {
      const [cities, hist] = await Promise.all([
        weatherApi.getCities(),
        weatherApi.getHistory()
      ]);
      setSavedCities(cities);
      setHistory(hist);
    } catch (err) {
      console.error('加载侧边栏数据失败:', err);
    }
  }, []);

  // 获取天气
  const fetchWeather = useCallback(async (lat, lon, city, country = '', admin = '') => {
    setLoading(true);
    setError(null);
    try {
      const data = await weatherApi.getWeather(lat, lon, city, country, admin);
      setWeather(data);
      loadSideData();
    } catch (err) {
      setError(err.message || '获取天气失败');
    } finally {
      setLoading(false);
    }
  }, [loadSideData]);

  // 检查城市是否已收藏
  const isCitySaved = useCallback(() => {
    if (!weather) return false;
    return savedCities.some(c =>
      c.name === weather.city &&
      Math.abs(c.latitude - weather.latitude) < 0.01
    );
  }, [weather, savedCities]);

  // 添加收藏城市
  const handleAddCity = async () => {
    if (!weather) return;
    try {
      await weatherApi.addCity({
        name: weather.city,
        latitude: weather.latitude,
        longitude: weather.longitude,
        country: weather.country,
        admin: weather.admin
      });
      loadSideData();
    } catch (err) {
      alert(err.message);
    }
  };

  // 删除收藏城市
  const handleDeleteCity = async (id) => {
    try {
      await weatherApi.deleteCity(id);
      loadSideData();
    } catch (err) {
      console.error('删除失败:', err);
    }
  };

  // 选择城市
  const handleSelectCity = (city) => {
    fetchWeather(city.latitude, city.longitude, city.name || city.city_name, city.country, city.admin);
  };

  // IP定位
  const handleLocate = async () => {
    setLoading(true);
    setError(null);
    try {
      const location = await weatherApi.getLocation();
      fetchWeather(location.latitude, location.longitude, location.city, location.country, location.region);
    } catch (err) {
      setError('定位失败，请手动输入城市');
      setLoading(false);
    }
  };

  // 搜索城市
  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await weatherApi.searchCity(searchQuery);
      if (data.results && data.results.length > 0) {
        const city = data.results[0];
        fetchWeather(city.latitude, city.longitude, city.name, city.country, city.admin);
      } else {
        setError('未找到该城市');
        setLoading(false);
      }
    } catch (err) {
      setError('搜索失败');
      setLoading(false);
    }
  };

  // 搜索建议
  const handleInputChange = async (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    try {
      const data = await weatherApi.searchCity(value);
      setSuggestions(data.results || []);
      setShowSuggestions(true);
    } catch (err) {
      console.error('搜索建议失败:', err);
    }
  };

  // 选择建议
  const handleSelectSuggestion = (city) => {
    setShowSuggestions(false);
    setSearchQuery('');
    fetchWeather(city.latitude, city.longitude, city.name, city.country, city.admin);
  };

  // 初始化 - 加载北京天气
  useEffect(() => {
    fetchWeather(39.9042, 116.4074, '北京', '中国', '北京');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="stars">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="container">
        <div className="header">
          <h1>像素天气预报</h1>
          <div className="subtitle">- Pixel Weather Station -</div>
        </div>

        <div className="search-box">
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="输入城市名称..."
              value={searchQuery}
              onChange={handleInputChange}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            {showSuggestions && suggestions.length > 0 && (
              <div className="suggestions">
                {suggestions.map((city, index) => (
                  <div
                    key={index}
                    className="suggestion-item"
                    onClick={() => handleSelectSuggestion(city)}
                  >
                    📍 {city.name}{city.admin ? `, ${city.admin}` : ''}{city.country ? `, ${city.country}` : ''}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="pixel-btn" onClick={handleSearch}>搜索</button>
          <button className="pixel-btn locate" onClick={handleLocate}>自动定位</button>
        </div>

        <Sidebar
          savedCities={savedCities}
          history={history}
          onSelectCity={handleSelectCity}
          onDeleteCity={handleDeleteCity}
        />

        {loading && (
          <div className="pixel-border">
            <div className="loading">正在获取天气数据</div>
          </div>
        )}

        {error && (
          <div className="pixel-border">
            <div className="error">❌ {error}</div>
          </div>
        )}

        {!loading && !error && weather && (
          <WeatherDisplay
            weather={weather}
            onAddCity={handleAddCity}
            isSaved={isCitySaved()}
          />
        )}

        <div className="footer">
          Data: Open-Meteo API | Made with pixels &amp; love
        </div>
      </div>
    </>
  );
}

export default App;
