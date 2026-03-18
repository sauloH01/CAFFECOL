"use client";

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useMemo } from 'react';
import { Globe } from 'lucide-react';

// Solución definitiva para los iconos en Next.js
const customIcon = typeof window !== 'undefined' ? L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
}) : null;

interface OriginMapProps {
  lat?: number;
  lng?: number;
  farmName: string;
}

export default function OriginMap({ lat, lng, farmName }: OriginMapProps) {
  // Validación de seguridad para evitar que Leaflet explote con valores nulos
  const isValidCoords = lat !== undefined && lng !== undefined && !isNaN(lat) && !isNaN(lng);

  if (!isValidCoords) {
    return (
      <div className="h-full w-full bg-stone-800 flex items-center justify-center text-stone-500">
        <div className="text-center">
          <Globe className="mx-auto mb-2 animate-pulse" />
          <p className="text-xs uppercase tracking-widest">Sincronizando GPS...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full grayscale-[0.2] hover:grayscale-0 transition-all duration-700">
      <MapContainer 
        center={[lat, lng]} 
        zoom={12} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false} // Quitamos controles para un look más "dashboard"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {customIcon && (
          <Marker position={[lat, lng]} icon={customIcon}>
            <Popup className="custom-popup">
              <div className="font-sans">
                <p className="font-bold text-amber-900">{farmName}</p>
                <p className="text-[10px] text-stone-500 uppercase font-bold">Origen Certificado</p>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}