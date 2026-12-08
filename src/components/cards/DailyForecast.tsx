import * as React from 'react';
import { Card } from './Card';
import { getWeather } from '../../api';
import { useQuery, useSuspenseQuery } from '@tanstack/react-query';
import { WeatherIcon } from '../weatherIcon';
import type { Coords } from '../../types';

type DailyForcastProps = {
  coords: Coords;
}

export function DailyForcast({ coords }: DailyForcastProps) {
  const { data } = useSuspenseQuery({
   queryKey: ['weather',coords],
    queryFn: () => getWeather(coords)
  })

  return (
    <div>
      <Card title="Daily Forecast" childrenClassName="flex flex-col gap-4">
        {data?.daily.map((day: any, index: number) => (
          <div key={day.dt} className="flex items-center justify-between">
            <p className="w-30">{new Date(day.dt * 1000).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}</p>
            <WeatherIcon src={day.weather[0].icon} />
            <p>{Math.round(day.temp.day)}°C</p>
            <p className="text-gray-500">{Math.round(day.temp.min)}°C</p>
            <p className="text-gray-500">{Math.round(day.temp.max)}°C</p>
          </div>
        ))}

      </Card>
    </div>
  );
}
