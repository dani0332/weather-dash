import type { Dispatch, SetStateAction } from 'react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

type LocationDropdownProps = {
  location: string
  setLocation: Dispatch<SetStateAction<string>>
}

export function LocationDropdown({ location, setLocation }: LocationDropdownProps) {
  return (

    < Select value={location}
      onValueChange={(value) => {
        setLocation(value)
        console.log(value);
      }
      }>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Cities" />
      </SelectTrigger>
      <SelectContent className="z-1501">
        <SelectGroup>
          {cities.map((city) => (
            <SelectItem key={city.value} value={city.label}>
              {city.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select >
  );
}

const cities = [
  { "label": "New York", "value": "new-york", "lat": 40.7128, "lon": -74.0060 },
  { "label": "London", "value": "london", "lat": 51.5072, "lon": -0.1276 },
  { "label": "Paris", "value": "paris", "lat": 48.8566, "lon": 2.3522 },
  { "label": "Tokyo", "value": "tokyo", "lat": 35.6762, "lon": 139.6503 },
  { "label": "Sydney", "value": "sydney", "lat": -33.8688, "lon": 151.2093 },
  { "label": "Rome", "value": "rome", "lat": 41.9028, "lon": 12.4964 },
  { "label": "Dubai", "value": "dubai", "lat": 25.2048, "lon": 55.2708 },
  { "label": "Singapore", "value": "singapore", "lat": 1.3521, "lon": 103.8198 },
  { "label": "Beijing", "value": "beijing", "lat": 39.9042, "lon": 116.4074 },
  { "label": "Mumbai", "value": "mumbai", "lat": 19.0760, "lon": 72.8777 },
  { "label": "Rio de Janeiro", "value": "rio-de-janeiro", "lat": -22.9068, "lon": -43.1729 },
  { "label": "Cape Town", "value": "cape-town", "lat": -33.9249, "lon": 18.4241 },
  { "label": "Toronto", "value": "toronto", "lat": 43.6532, "lon": -79.3832 },
  { "label": "Los Angeles", "value": "los-angeles", "lat": 34.0522, "lon": -118.2437 },
  { "label": "Istanbul", "value": "istanbul", "lat": 41.0082, "lon": 28.9784 },
  { "label": "Mexico City", "value": "mexico-city", "lat": 19.4326, "lon": -99.1332 },
  { "label": "Cairo", "value": "cairo", "lat": 30.0444, "lon": 31.2357 },
  { "label": "Seoul", "value": "seoul", "lat": 37.5665, "lon": 126.9780 },
  { "label": "Moscow", "value": "moscow", "lat": 55.7558, "lon": 37.6173 },
  { "label": "Auckland", "value": "auckland", "lat": -36.8509, "lon": 174.7645 }
]
