import { useState } from 'react'

import './App.css'
import { useQuery } from '@tanstack/react-query'
import { getWeather } from './api'
import { DailyForcast } from './components/cards/DailyForecast'
import { HourlyForecast } from './components/cards/HourlyForecast'
import { CurrentWeather } from './components/cards/CurrentWeather'
import { AdditionalInfo } from './components/cards/AdditionalInfo'

function App() {

  const { data } = useQuery({
    queryKey: ['weather'],
    queryFn: () => getWeather({ lat: 10, lon: 25 })
  })


  return (
    <div className="flex flex-col gap-8">
      <CurrentWeather />
      <HourlyForecast />
      <DailyForcast />
      <AdditionalInfo/>
    </div>
  )
}

export default App
