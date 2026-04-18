import React from 'react';
import type { ForecastDay } from '../types/weather';

interface Props {
  day: ForecastDay;
}

export const ForecastCard: React.FC<Props> = ({ day }) => {
  return (
    <div className="glass flex-shrink-0 w-32 p-5 text-center">
      <div className="text-sm font-medium text-gray-500 mb-3">{day.date}</div>
      <div className="text-4xl font-headline font-bold text-primary mb-2">
        {day.maxTemp}°
      </div>
      <div className="text-xs text-gray-400 mb-3">最低 {day.minTemp}°</div>
      <div className="text-sm text-gray-600">{day.condition}</div>
    </div>
  );
};
