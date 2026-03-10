const API_BASE = 'http://localhost:8000/api';

export const weatherApi = {
  // 通过IP获取位置
  async getLocation() {
    const response = await fetch(`${API_BASE}/location`);
    if (!response.ok) throw new Error('定位失败');
    return response.json();
  },

  // 搜索城市
  async searchCity(city) {
    const response = await fetch(`${API_BASE}/geocode?city=${encodeURIComponent(city)}`);
    return response.json();
  },

  // 获取天气
  async getWeather(lat, lon, city, country = '', admin = '') {
    const params = new URLSearchParams({ lat, lon, city, country, admin });
    const response = await fetch(`${API_BASE}/weather?${params}`);
    if (!response.ok) throw new Error('获取天气失败');
    return response.json();
  },

  // 获取常用城市
  async getCities() {
    const response = await fetch(`${API_BASE}/cities`);
    return response.json();
  },

  // 添加常用城市
  async addCity(city) {
    const response = await fetch(`${API_BASE}/cities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(city)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || '添加失败');
    }
    return response.json();
  },

  // 删除常用城市
  async deleteCity(id) {
    const response = await fetch(`${API_BASE}/cities/${id}`, { method: 'DELETE' });
    return response.json();
  },

  // 获取历史记录
  async getHistory() {
    const response = await fetch(`${API_BASE}/history`);
    return response.json();
  }
};
