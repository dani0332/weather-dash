import clsx from 'clsx';
import * as React from 'react';

type WeatherIconProps = {
    src: string;
    className?: string;
}

export function WeatherIcon({ src,className }: WeatherIconProps) {
    return (
        <img
            className={clsx("size-10",className)}
            src={`https://openweathermap.org/img/wn/${src}.png`} alt="Weather Icon" />
    );
}
