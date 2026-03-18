'use client';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// FIX PARA ICONOS DE LEAFLET
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Interfaces exportadas para que page.tsx las reconozca
export interface TraceRecord {
  id: string;
  stage: string;
  location: string;
  latitude?: number;
  longitude?: number;
}

export interface TraceMapProps {
  geoPoints: [number, number][];
  records: TraceRecord[];
}

function FitBounds({ positions }: { positions: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (positions.length > 0) {
      map.fitBounds(positions, { padding: [50, 50], maxZoom: 12 });
    }
  }, [map, positions]);
  return null;
}

export default function TraceMapContent({ geoPoints, records }: TraceMapProps) {
  const center: [number, number] = geoPoints.length > 0 ? geoPoints[0] : [4.5709, -74.2973];

  return (
    <MapContainer
      center={center}
      zoom={8}
      className="h-full w-full"
      scrollWheelZoom={false}
    >
      <TileLayer 
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
      />
      
      {geoPoints.length > 1 && <FitBounds positions={geoPoints} />}
      
      {records
        .filter((r) => r.latitude && r.longitude)
        .map((record) => (
          <Marker 
            key={record.id} 
            position={[record.latitude as number, record.longitude as number]}
          >
            <Popup>
              <div className="p-1">
                <p className="font-bold text-stone-900">{record.stage}</p>
                <p className="text-xs text-stone-600">{record.location}</p>
              </div>
            </Popup>
          </Marker>
        ))}

      {geoPoints.length > 1 && (
        <Polyline 
          positions={geoPoints} 
          pathOptions={{ color: '#f59e0b', weight: 3, dashArray: '8, 12', lineCap: 'round' }} 
        />
      )}
    </MapContainer>
  );
}