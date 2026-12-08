import { Suspense, useState } from 'react'

import './App.css'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getGeocode, getWeather } from './api'
import { DailyForcast } from './components/cards/DailyForecast'
import { HourlyForecast } from './components/cards/HourlyForecast'
import { CurrentWeather } from './components/cards/CurrentWeather'
import { AdditionalInfo } from './components/cards/AdditionalInfo'
import { Map } from './components/Map'
import type { Coords } from './types'
import { LocationDropdown } from './components/dropdowns/LocationDropdown'

function App() {

  const [coordinates, setCoords] = useState<Coords>({ lat: 40, lon: 55 })

  const [location, setLocation] = useState<string>('Tokyo')

  const { data: geocodeData } = useQuery({
    queryKey: ['geocode', location],
    queryFn: () => getGeocode(location),
    // placeholderData: keepPreviousData
  })

  const onMapClick = (lat: number, lon: number) => {
    setCoords({ lat, lon })
    setLocation("custom")
  }

  // console.log('geocodeData: ', geocodeData.lat, geocodeData.lon);

  const coords = location === "custom" ? 
  coordinates : 
  { lat: geocodeData?.lat ?? 0, lon: geocodeData?.lon ?? 0 }

  console.log('App coords: ', coords)

  return (
    <div className="flex flex-col gap-8">
      <LocationDropdown location={location} setLocation={setLocation} />
      <Map coords={coords} onMapClick={onMapClick} />
      
      <Suspense fallback={<p>Loading weather...</p>}>

      <CurrentWeather coords={coords} />
      <HourlyForecast coords={coords} />
      <DailyForcast coords={coords} />
      <AdditionalInfo coords={coords} />

      </Suspense>
    </div>
  )
}

export default App
