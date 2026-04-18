import { useState, useEffect } from 'react';

const STORAGE_KEY = 'weather-app-cities';

// Helper to safely access localStorage
const getLocalStorage = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  // Fallback for test environments
  return {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {},
  };
};

export interface City {
  id: string;
  name: string;
  lat: number;
  lon: number;
}

export const useCityManager = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCityId, setSelectedCityId] = useState<string>('');

  useEffect(() => {
    const storage = getLocalStorage();
    const stored = storage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      setCities(parsed);
      if (parsed.length > 0) {
        setSelectedCityId(parsed[0].id);
      }
    } else {
      // 預設城市
      const defaults: City[] = [
        { id: '1', name: '台北', lat: 25.0330, lon: 121.5654 },
        { id: '2', name: '新竹', lat: 24.8095, lon: 120.9740 },
        { id: '3', name: '台中', lat: 24.1477, lon: 120.6736 },
      ];
      setCities(defaults);
      setSelectedCityId(defaults[0].id);
      storage.setItem(STORAGE_KEY, JSON.stringify(defaults));
    }
  }, []);

  const addCity = (city: City) => {
    const updated = [...cities, city];
    setCities(updated);
    getLocalStorage().setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const removeCity = (id: string) => {
    const updated = cities.filter(c => c.id !== id);
    setCities(updated);
    getLocalStorage().setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return {
    cities,
    selectedCityId,
    setSelectedCityId,
    addCity,
    removeCity,
  };
};
