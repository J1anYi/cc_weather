// 像素风样式
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Press Start 2P', monospace;
    background: linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    min-height: 100vh;
    color: #fff;
    padding: 20px;
    image-rendering: pixelated;
  }

  .container {
    max-width: 900px;
    margin: 0 auto;
  }

  .pixel-border {
    border: 4px solid;
    border-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12'%3E%3Crect x='0' y='0' width='4' height='4' fill='%23fff'/%3E%3Crect x='4' y='0' width='4' height='4' fill='%23888'/%3E%3Crect x='8' y='0' width='4' height='4' fill='%23555'/%3E%3Crect x='0' y='4' width='4' height='4' fill='%23888'/%3E%3Crect x='4' y='4' width='4' height='4' fill='%23555'/%3E%3Crect x='8' y='4' width='4' height='4' fill='%23333'/%3E%3Crect x='0' y='8' width='4' height='4' fill='%23555'/%3E%3Crect x='4' y='8' width='4' height='4' fill='%23333'/%3E%3Crect x='8' y='8' width='4' height='4' fill='%23111'/%3E%3C/svg%3E") 4 stretch;
    background: rgba(0, 0, 0, 0.3);
    padding: 20px;
    margin-bottom: 20px;
  }

  .header {
    text-align: center;
    margin-bottom: 20px;
  }

  .header h1 {
    font-size: 24px;
    color: #ffd700;
    text-shadow: 3px 3px 0 #ff6b35, 6px 6px 0 rgba(0,0,0,0.3);
    margin-bottom: 10px;
  }

  .header .subtitle {
    font-size: 10px;
    color: #88d8b0;
  }

  .search-box {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }

  .search-wrapper {
    position: relative;
    flex: 1;
    min-width: 200px;
  }

  .search-box input {
    width: 100%;
    padding: 12px;
    font-family: 'Press Start 2P', monospace;
    font-size: 10px;
    border: 4px solid #4a90d9;
    background: rgba(0, 0, 0, 0.5);
    color: #fff;
    outline: none;
  }

  .search-box input::placeholder {
    color: #666;
  }

  .search-box input:focus {
    border-color: #ffd700;
    box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
  }

  .pixel-btn {
    padding: 12px 20px;
    font-family: 'Press Start 2P', monospace;
    font-size: 10px;
    border: none;
    background: #4a90d9;
    color: #fff;
    cursor: pointer;
    transition: all 0.1s;
  }

  .pixel-btn:hover {
    background: #5aa0e9;
    transform: translate(-2px, -2px);
    box-shadow: 4px 4px 0 #2a5a99;
  }

  .pixel-btn:active {
    transform: translate(0, 0);
    box-shadow: none;
  }

  .pixel-btn.locate {
    background: #ff6b35;
  }

  .pixel-btn.locate:hover {
    background: #ff8555;
    box-shadow: 4px 4px 0 #cc4422;
  }

  .pixel-btn.danger {
    background: #ff4757;
  }

  .pixel-btn.danger:hover {
    background: #ff6b81;
    box-shadow: 4px 4px 0 #c0392b;
  }

  .pixel-btn.success {
    background: #2ed573;
  }

  .pixel-btn.success:hover {
    background: #7bed9f;
    box-shadow: 4px 4px 0 #1e8449;
  }

  .suggestions {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.95);
    border: 2px solid #4a90d9;
    max-height: 200px;
    overflow-y: auto;
    z-index: 100;
  }

  .suggestion-item {
    padding: 10px;
    cursor: pointer;
    font-size: 10px;
    border-bottom: 1px solid #333;
  }

  .suggestion-item:hover {
    background: rgba(74, 144, 217, 0.3);
  }

  .current-weather {
    text-align: center;
  }

  .datetime {
    font-size: 10px;
    color: #88d8b0;
    margin-bottom: 10px;
  }

  .city-name {
    font-size: 14px;
    color: #ffd700;
    margin-bottom: 15px;
  }

  .weather-main {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 30px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }

  .weather-icon {
    font-size: 80px;
    filter: drop-shadow(4px 4px 0 rgba(0,0,0,0.5));
    animation: float 3s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }

  .weather-temp {
    font-size: 48px;
    color: #ffd700;
    text-shadow: 4px 4px 0 rgba(0,0,0,0.5);
  }

  .weather-desc {
    font-size: 12px;
    color: #ff9a8b;
    margin-top: 10px;
  }

  .weather-details {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 15px;
    margin-top: 20px;
  }

  .detail-item {
    background: rgba(255, 255, 255, 0.1);
    padding: 15px;
    text-align: center;
  }

  .detail-item .label {
    font-size: 8px;
    color: #88d8b0;
    margin-bottom: 8px;
  }

  .detail-item .value {
    font-size: 14px;
    color: #fff;
  }

  .detail-item .icon {
    font-size: 20px;
    margin-bottom: 5px;
  }

  .forecast-title {
    font-size: 14px;
    color: #ffd700;
    margin-bottom: 15px;
    text-align: center;
  }

  .forecast-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    gap: 10px;
  }

  .forecast-day {
    background: rgba(255, 255, 255, 0.05);
    padding: 15px 10px;
    text-align: center;
    transition: all 0.2s;
  }

  .forecast-day:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-5px);
  }

  .forecast-day .day {
    font-size: 10px;
    color: #88d8b0;
    margin-bottom: 5px;
  }

  .forecast-day .date {
    font-size: 8px;
    color: #666;
    margin-bottom: 10px;
  }

  .forecast-day .icon {
    font-size: 30px;
    margin-bottom: 10px;
  }

  .forecast-day .temps {
    font-size: 10px;
  }

  .forecast-day .high {
    color: #ff9a8b;
  }

  .forecast-day .low {
    color: #4a90d9;
  }

  .loading {
    text-align: center;
    padding: 40px;
    font-size: 12px;
    color: #88d8b0;
  }

  .error {
    text-align: center;
    padding: 20px;
    color: #ff6b6b;
    font-size: 10px;
  }

  .footer {
    text-align: center;
    font-size: 8px;
    color: #555;
    margin-top: 20px;
  }

  .sidebar {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 20px;
  }

  .sidebar-box {
    padding: 15px;
  }

  .sidebar-title {
    font-size: 12px;
    color: #ffd700;
    margin-bottom: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .city-list {
    list-style: none;
  }

  .city-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px;
    margin-bottom: 5px;
    background: rgba(255, 255, 255, 0.05);
    font-size: 10px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .city-item:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  .city-item .delete-btn {
    background: none;
    border: none;
    color: #ff4757;
    cursor: pointer;
    font-size: 12px;
    padding: 0 5px;
  }

  .add-city-btn {
    margin-top: 10px;
    width: 100%;
    padding: 8px;
    font-size: 8px;
  }

  .stars {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
    overflow: hidden;
  }

  .star {
    position: absolute;
    width: 4px;
    height: 4px;
    background: #fff;
    animation: twinkle 2s ease-in-out infinite;
  }

  @keyframes twinkle {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 1; }
  }

  @media (max-width: 500px) {
    .header h1 { font-size: 18px; }
    .weather-temp { font-size: 36px; }
    .weather-icon { font-size: 60px; }
  }
`;

export default styles;
