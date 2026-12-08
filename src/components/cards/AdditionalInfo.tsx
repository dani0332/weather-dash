import * as React from 'react';
import { Card } from './Card';
import { useSuspenseQuery } from '@tanstack/react-query';
import { getWeather } from '../../api';

import Sunrise from "/src/assets/sunrise.svg?react";
import Sunset from "/src/assets/sunset.svg?react";
import Wind from "/src/assets/wind.svg?react";
import Pressure from "/src/assets/pressure.svg?react";
import Cloudy from "/src/assets/cloudy.svg?react";
import Brightness from "/src/assets/brightness.svg?react";
import Uparrow from "/src/assets/uparrow.svg?react";
import type { Coords } from '../../types';


type AdditionalInfoProps = {
  coords: Coords;
}

export function AdditionalInfo({ coords }: AdditionalInfoProps) {

  const { data } = useSuspenseQuery({
   queryKey: ['weather',coords],
    queryFn: () => getWeather(coords)
  })

  return (
    <Card title="Additional Info" childrenClassName="flex flex-col gap-8">

      {rows.map(({ label, value, icon: Icon }) => (
        <div className="flex justify-between" key={value}>
          <div className="flex flex gap-4">
            <span className="text-gray-500">{label}</span>
            <Icon className="w-5 h-5 invert" />
          </div>
          <span>
            <FormatComponent value={value} number={data.current[value]} />
          </span>
        </div>
      ))}

    </Card>
  );
}

function FormatComponent({ value, number }: { value: string, number: number }) {

  if (value == 'sunrise' || value == 'sunset') {
    return new Date(number * 1000).toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    })
  }

  if (value == 'wind_deg') {
    return <Uparrow
      className="size-8 invert"
      style={{ transform: `rotate(${number}deg)` }} />
  }

  return number;

}

const rows = [
  {
    label: "Cloudiness (%)",
    value: 'clouds',
    icon: Cloudy
  },
  {
    label: "UV Index",
    value: 'uvi',
    icon: Brightness
  },

  {
    label: "Wind Direction",
    value: 'wind_deg',
    icon: Wind
  },
  {
    label: "Pressure (hPa)",
    value: 'pressure',
    icon: Pressure
  }
  , {
    label: "Sunrise",
    value: 'sunrise',
    icon: Sunrise
  }, {
    label: "Sunset",
    value: 'sunset',
    icon: Sunset
  }
] as const
