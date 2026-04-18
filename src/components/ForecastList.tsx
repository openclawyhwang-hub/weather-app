import React from 'react';
import type { ForecastDay } from '../types/weather';
import { ForecastCard } from './ForecastCard';

interface Props {
  forecast: ForecastDay[];
}

export const ForecastList: React.FC<Props> = ({ forecast }) => {
  return (
    <div className="flex gap-4 overflow-x-auto py-4">
      {forecast.map((day, index) => (
        <ForecastCard key={index} day={day} />
      ))}
    </div>
  );
};
