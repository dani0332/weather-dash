import * as React from 'react';
import { MapContainer } from 'react-leaflet/MapContainer';
import { Marker } from 'react-leaflet/Marker';
import { TileLayer } from 'react-leaflet/TileLayer';
import 'leaflet/dist/leaflet.css';
import { useMap, useMapEvents } from 'react-leaflet/hooks';
import type { Coords } from '../types';


export interface MapProps {
  coords: Coords;
  onMapClick: (lat: number, lon: number) => void;
}

export function Map({ coords, onMapClick }: MapProps) {
  const { lat, lon } = coords;
  return (
    <MapContainer className="isolate"
      center={[lat, lon]} zoom={5} style={{
        width: '1000px',
        height: '300px',
      }}>
      <MapClick onMapClick={onMapClick} coords={coords} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={{ lat, lon }} />
    </MapContainer>
  );
}

function MapClick({ onMapClick, coords }:
  { onMapClick: (lat: number, lon: number) => void, coords: Coords }) {

  const map = useMapEvents({
    
    click(e) {
      const { lat, lng } = e.latlng;

      onMapClick(lat, lng);
      

      console.log('Map clicked at: ', e.latlng);
    },
  });

  const {lat,lon} = coords;

  map.panTo([lat, lon]);

  return null;
}
