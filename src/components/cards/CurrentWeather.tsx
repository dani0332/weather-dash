import * as React from 'react';
import { getWeather } from '../../api';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Card } from './Card';
import { WeatherIcon } from '../weatherIcon';
import type { Coords } from '../../types';

type CurrentWeatherProps = {
  coords: Coords;
}

export function CurrentWeather({ coords }: CurrentWeatherProps) {
  
  
  console.log("curr wea ", coords);
  const { data } = useSuspenseQuery({
    queryKey: ['weather', coords],
    queryFn: () => getWeather(coords)
  })

  return (
    <Card title="Current Weather" childrenClassName="flex flex-col items-center gap-6">
      <div>
        <h2 className="text-6xl font-semibold text-center items-center">{Math.round(data?.current?.temp)}°C</h2>
        <WeatherIcon src={data?.current?.weather[0]?.icon}
          className="size-18"
        />
        <h3 className="text-center">{data?.current?.weather[0]?.description}</h3>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-xl text-center">Local Time:</p>
        <h3 className="text-3xl">{new Intl.DateTimeFormat('en', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: data?.timezone
        }).format(new Date(data?.current?.dt * 1000))}</h3>
      </div>

      <div className="flex justify-between w-full">
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-500">Feels Like:</p>
          <p className="text-3xl">{Math.round(data?.current?.feels_like)}°C</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-500">Humdity:</p>
          <p className="text-3xl">{Math.round(data?.current?.humidity)}%</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-500">Wind:</p>
          <p className="text-3xl">{Math.round(data?.current?.wind_speed)} mph</p>
        </div>
      </div>
    </Card>
  );
}
