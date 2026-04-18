import React from 'react';
import type { WeatherData } from '../types/weather';

interface Props {
  data: WeatherData;
}

export const CurrentWeather: React.FC<Props> = ({ data }) => {
  return (
    <div className="glass p-8 md:p-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-2xl font-headline text-primary mb-2">{data.city}</h2>
          <div className="text-8xl md:text-9xl font-headline font-bold text-primary leading-none">
            {data.temperature}°
          </div>
          <p className="text-2xl text-gray-600 mt-4">{data.condition}</p>
        </div>
        <div className="flex gap-8 text-right">
          <div>
            <div className="text-sm text-gray-500 mb-1">濕度</div>
            <div className="text-2xl font-bold text-primary">{data.humidity}%</div>
          </div>
          <div>
            <div className="text-sm text-gray-500 mb-1">風速</div>
            <div className="text-2xl font-bold text-primary">{data.windSpeed} <span className="text-sm">km/h</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};
