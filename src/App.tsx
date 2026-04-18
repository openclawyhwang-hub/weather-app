import { useState, useEffect } from 'react';
import { CurrentWeather } from './components/CurrentWeather';
import { ForecastList } from './components/ForecastList';
import { useCityManager, type City } from './hooks/useCityManager';
import { fetchWeather, fetchForecast } from './services/weatherApi';
import type { WeatherData, ForecastDay } from './types/weather';

function App() {
  const { cities, selectedCityId, setSelectedCityId, addCity } = useCityManager();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(true);

  const selectedCity = cities.find(c => c.id === selectedCityId);

  useEffect(() => {
    if (!selectedCity) return;

    const loadData = async () => {
      setLoading(true);
      try {
        const [weatherData, forecastData] = await Promise.all([
          fetchWeather(selectedCity.lat, selectedCity.lon),
          fetchForecast(selectedCity.lat, selectedCity.lon),
        ]);
        setWeather({ ...weatherData, city: selectedCity.name });
        setForecast(forecastData);
      } catch (error) {
        console.error('Failed to load weather:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [selectedCity]);

  const handleLocationDetect = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        const newCity: City = {
          id: `loc-${Date.now()}`,
          name: '我的位置',
          lat: latitude,
          lon: longitude,
        };
        addCity(newCity);
        setSelectedCityId(newCity.id);
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-primary text-xl">載入中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">天氣預報</h1>
          <button
            onClick={handleLocationDetect}
            className="glass px-6 py-3 rounded-2xl text-primary font-medium hover:bg-primary-fixed transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            📍 我的位置
          </button>
        </div>

        {/* City Selector */}
        <select
          value={selectedCityId}
          onChange={(e) => setSelectedCityId(e.target.value)}
          className="glass px-6 py-4 rounded-2xl text-primary text-lg font-medium w-full max-w-sm cursor-pointer shadow-lg"
        >
          {cities.map(city => (
            <option key={city.id} value={city.id} className="bg-white">{city.name}</option>
          ))}
        </select>

        {/* Current Weather */}
        {weather && <CurrentWeather data={weather} />}

        {/* Forecast */}
        {forecast.length > 0 && (
          <div>
            <h3 className="text-xl font-headline font-semibold text-primary mb-4">10 天預報</h3>
            <ForecastList forecast={forecast} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
