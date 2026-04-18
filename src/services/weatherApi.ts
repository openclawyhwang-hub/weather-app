import type { WeatherData, ForecastDay } from '../types/weather';

export const fetchWeather = async (lat: number, lon: number): Promise<WeatherData> => {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`
  );
  const data = await response.json();
  
  return {
    temperature: Math.round(data.current.temperature_2m),
    condition: getWeatherCondition(data.current.weather_code),
    humidity: data.current.relative_humidity_2m,
    windSpeed: Math.round(data.current.wind_speed_10m),
    city: '未知城市',
  };
};

export const fetchForecast = async (lat: number, lon: number): Promise<ForecastDay[]> => {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=10`
  );
  const data = await response.json();
  
  return data.daily.time.map((date: string, index: number) => ({
    date: new Date(date).toLocaleDateString('zh-TW', { weekday: 'short', month: 'short', day: 'numeric' }),
    maxTemp: Math.round(data.daily.temperature_2m_max[index]),
    minTemp: Math.round(data.daily.temperature_2m_min[index]),
    condition: getWeatherCondition(data.daily.weather_code[index]),
  }));
};

export const getWeatherCondition = (code: number): string => {
  const conditions: Record<number, string> = {
    0: '晴朗',
    1: '大部分晴朗',
    2: '多雲',
    3: '陰天',
    45: '霧',
    48: '霧',
    51: '毛毛雨',
    53: '毛毛雨',
    55: '毛毛雨',
    61: '小雨',
    63: '中雨',
    65: '大雨',
    80: '陣雨',
    81: '陣雨',
    82: '陣雨',
    95: '雷雨',
    96: '雷雨',
    99: '雷雨',
  };
  return conditions[code] || '未知';
};
