// Coordinates for Busan Jin-gu Yangjeong-dong (부산진구 양정동)
const LATITUDE = 35.172;
const LONGITUDE = 129.071;

// Elements
const dateEl = document.getElementById('current-date');
const timeEl = document.getElementById('current-time');
const tempEl = document.getElementById('current-temp');
const weatherDescEl = document.getElementById('weather-desc');
const weatherIconEl = document.getElementById('weather-icon');
const apparentTempEl = document.getElementById('apparent-temp');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');
const precipitationEl = document.getElementById('precipitation');
const refreshBtn = document.getElementById('refresh-btn');

// Update Clock
function updateClock() {
    const now = new Date();
    
    // Format Date
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' };
    dateEl.textContent = now.toLocaleDateString('ko-KR', options);
    
    // Format Time
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    timeEl.textContent = `${hours}:${minutes}:${seconds}`;
}

// Weather Code mapping to description & FontAwesome Icon
// WMO weather interpretation codes (https://open-meteo.com/en/docs)
function getWeatherStatus(code, isDay) {
    const weatherMap = {
        0: { desc: '맑음', icon: isDay ? 'fa-sun' : 'fa-moon', color: isDay ? '#ffd166' : '#a2d2ff' },
        1: { desc: '대체로 맑음', icon: isDay ? 'fa-cloud-sun' : 'fa-cloud-moon', color: '#e9ecef' },
        2: { desc: '구름 조금', icon: isDay ? 'fa-cloud-sun' : 'fa-cloud-moon', color: '#cbd5e1' },
        3: { desc: '흐림', icon: 'fa-cloud', color: '#94a3b8' },
        45: { desc: '안개', icon: 'fa-smog', color: '#a1a1aa' },
        48: { desc: '침적 안개', icon: 'fa-smog', color: '#a1a1aa' },
        51: { desc: '가벼운 이슬비', icon: 'fa-cloud-rain', color: '#38bdf8' },
        53: { desc: '이슬비', icon: 'fa-cloud-rain', color: '#38bdf8' },
        55: { desc: '짙은 이슬비', icon: 'fa-cloud-showers-heavy', color: '#0284c7' },
        56: { desc: '가벼운 빙결 이슬비', icon: 'fa-cloud-meatball', color: '#93c5fd' },
        57: { desc: '짙은 빙결 이슬비', icon: 'fa-cloud-meatball', color: '#60a5fa' },
        61: { desc: '약한 비', icon: 'fa-cloud-rain', color: '#38bdf8' },
        63: { desc: '보통 비', icon: 'fa-cloud-rain', color: '#0284c7' },
        65: { desc: '강한 비', icon: 'fa-cloud-showers-heavy', color: '#1d4ed8' },
        66: { desc: '가벼운 빙결 비', icon: 'fa-cloud-meatball', color: '#93c5fd' },
        67: { desc: '강한 빙결 비', icon: 'fa-cloud-showers-heavy', color: '#3b82f6' },
        71: { desc: '약한 눈', icon: 'fa-snowflake', color: '#ffffff' },
        73: { desc: '보통 눈', icon: 'fa-snowflake', color: '#ffffff' },
        75: { desc: '강한 눈', icon: 'fa-snowflake', color: '#ffffff' },
        77: { desc: '싸락눈', icon: 'fa-snowflake', color: '#e2e8f0' },
        80: { desc: '소나기', icon: 'fa-cloud-showers-water', color: '#0284c7' },
        81: { desc: '보통 소나기', icon: 'fa-cloud-showers-water', color: '#1d4ed8' },
        82: { desc: '강한 소나기', icon: 'fa-cloud-showers-heavy', color: '#1e3a8a' },
        85: { desc: '가벼운 소낙눈', icon: 'fa-cloud-meatball', color: '#cbd5e1' },
        86: { desc: '강한 소낙눈', icon: 'fa-snowflake', color: '#ffffff' },
        95: { desc: '뇌우', icon: 'fa-cloud-bolt', color: '#f59e0b' },
        96: { desc: '가벼운 우박을 동반한 뇌우', icon: 'fa-cloud-bolt', color: '#f59e0b' },
        99: { desc: '강한 우박을 동반한 뇌우', icon: 'fa-cloud-bolt', color: '#d97706' }
    };
    
    return weatherMap[code] || { desc: '날씨 정보 알 수 없음', icon: 'fa-circle-question', color: '#ffffff' };
}

// Fetch Weather Data
async function fetchWeather() {
    // Show rotation animation
    refreshBtn.querySelector('i').classList.add('fa-spin');
    
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,wind_speed_10m&timezone=Asia%2FSeoul`;
        
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('날씨 서버 응답 에러');
        }
        
        const data = await response.json();
        const current = data.current;
        
        // Update UI
        tempEl.textContent = Math.round(current.temperature_2m);
        apparentTempEl.textContent = `${Math.round(current.apparent_temperature)}°C`;
        humidityEl.textContent = `${current.relative_humidity_2m}%`;
        windSpeedEl.textContent = `${current.wind_speed_10m.toFixed(1)} m/s`;
        precipitationEl.textContent = `${current.precipitation} mm`;
        
        // Weather Status & Icon
        const status = getWeatherStatus(current.weather_code, current.is_day === 1);
        weatherDescEl.textContent = status.desc;
        
        // Reset classes and set new icon
        weatherIconEl.className = `fa-solid ${status.icon} weather-main-icon`;
        weatherIconEl.style.color = status.color;
        
    } catch (error) {
        console.error('날씨 데이터를 가져오는 도중 오류가 발생했습니다:', error);
        weatherDescEl.textContent = '데이터 통신 오류';
    } finally {
        // Remove spin animation after a slight delay for better visual feedback
        setTimeout(() => {
            refreshBtn.querySelector('i').classList.remove('fa-spin');
        }, 600);
    }
}

// Initialize
updateClock();
setInterval(updateClock, 1000);

fetchWeather();
// Refresh every 10 minutes (600,000 ms)
setInterval(fetchWeather, 600000);

// Add event listener to refresh button
refreshBtn.addEventListener('click', fetchWeather);

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then(reg => console.log('Service Worker registered successfully:', reg.scope))
            .catch(err => console.log('Service Worker registration failed:', err));
    });
}
