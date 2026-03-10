import React from 'react';

function Sidebar({ savedCities, history, onSelectCity, onDeleteCity }) {
  return (
    <div className="sidebar">
      <div className="pixel-border sidebar-box">
        <div className="sidebar-title">
          <span>⭐ 收藏城市</span>
        </div>
        {savedCities.length === 0 ? (
          <div style={{ fontSize: '10px', color: '#666', textAlign: 'center', padding: '20px' }}>
            暂无收藏城市
          </div>
        ) : (
          <ul className="city-list">
            {savedCities.map(city => (
              <li
                className="city-item"
                key={city.id}
                onClick={() => onSelectCity(city)}
              >
                <span>📍 {city.name}{city.admin ? `, ${city.admin}` : ''}</span>
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCity(city.id);
                  }}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="pixel-border sidebar-box">
        <div className="sidebar-title">
          <span>🕐 查询历史</span>
        </div>
        {history.length === 0 ? (
          <div style={{ fontSize: '10px', color: '#666', textAlign: 'center', padding: '20px' }}>
            暂无查询记录
          </div>
        ) : (
          <ul className="city-list">
            {history.map((item, index) => (
              <li
                className="city-item"
                key={index}
                onClick={() => onSelectCity(item)}
              >
                <span>📍 {item.city_name}{item.admin ? `, ${item.admin}` : ''}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Sidebar;
