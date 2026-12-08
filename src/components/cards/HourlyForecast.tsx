import * as React from 'react';
import { Card } from './Card';
import { useSuspenseQuery } from '@tanstack/react-query';
import { getWeather } from '../../api';
import { WeatherIcon } from '../weatherIcon';
import type { Coords } from '../../types';

type HourlyForecastProps = {
  coords: Coords;
}

export function HourlyForecast({ coords }: HourlyForecastProps) {
  const { data } = useSuspenseQuery({
   queryKey: ['weather',coords],
    queryFn: () => getWeather(coords)
  })

  return (
    <Card title="Hourly Forecast" childrenClassName="flex flex-row gap-3 overflow-x-auto">
      {data.hourly.map(hour => (
        <div className="flex flex-col gap-2 items-center" key={hour.dt}>
          <p>{Math.round(hour.temp)}°C</p>
          <WeatherIcon src={hour.weather[0].icon} />
          <p className="whitespace-nowrap text-center text-sm">{new Date(hour.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })}</p>
        </div>
      ))}
    </Card>
  );
}
