'use client';
import 'leaflet/dist/leaflet.css';
import { TileLayer } from 'react-leaflet';
import { MapContainer } from 'react-leaflet/MapContainer';

const position: [number, number] = [41.0561, 28.9871];

const Map = () => {
  if (typeof window === 'undefined') {
    return;
  }
  return (
    <>
      <MapContainer className="h-full w-full" center={position} zoom={16}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      </MapContainer>
    </>
  );
};

export default Map;
