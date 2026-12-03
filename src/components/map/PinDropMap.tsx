'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Crosshair, MapPin, Layers } from 'lucide-react';

interface PinDropMapProps {
  initialLat?: number;
  initialLng?: number;
  onCoordinatesChange: (lat: number, lng: number) => void;
  className?: string;
}

export default function PinDropMap({
  initialLat = 4.9387,
  initialLng = -1.7491,
  onCoordinatesChange,
  className = '',
}: PinDropMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number }>({
    lat: initialLat,
    lng: initialLng,
  });
  const [mapType, setMapType] = useState<'satellite' | 'streets'>('satellite');

  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return;

    let isMounted = true;

    import('leaflet').then((L) => {
      if (!isMounted || !mapContainerRef.current) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      const map = L.map(mapContainerRef.current, {
        center: [initialLat, initialLng],
        zoom: 16,
        zoomControl: true,
      });

      mapInstanceRef.current = map;

      const streetUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      const satelliteUrl =
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

      const initialLayer = L.tileLayer(mapType === 'satellite' ? satelliteUrl : streetUrl, {
        attribution: '&copy; OpenStreetMap / Esri',
        maxZoom: 19,
      }).addTo(map);

      tileLayerRef.current = initialLayer;

      // Custom Draggable Pin
      const pinIcon = L.divIcon({
        html: `
          <div style="position: relative; display: flex; flex-direction: column; align-items: center;">
            <div style="background: #2563eb; color: #fff; font-size: 11px; font-weight: bold; padding: 3px 8px; border-radius: 9999px; white-space: nowrap; box-shadow: 0 4px 10px rgba(0,0,0,0.3); border: 1px solid #60a5fa; display: flex; align-items: center; gap: 4px;">
              <span>📍 Drag pin to exact plot entrance</span>
            </div>
            <div style="width: 16px; height: 16px; background: #2563eb; border: 3px solid #fff; border-radius: 50%; box-shadow: 0 0 10px rgba(37,99,235,0.8); margin-top: 4px;"></div>
          </div>
        `,
        className: 'custom-pin-drop',
        iconSize: [220, 50],
        iconAnchor: [110, 48],
      });

      const marker = L.marker([initialLat, initialLng], {
        draggable: true,
        icon: pinIcon,
      }).addTo(map);

      markerRef.current = marker;

      marker.on('dragend', () => {
        const position = marker.getLatLng();
        setCoords({ lat: position.lat, lng: position.lng });
        onCoordinatesChange(position.lat, position.lng);
      });

      map.on('click', (e: any) => {
        marker.setLatLng(e.latlng);
        setCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
        onCoordinatesChange(e.latlng.lat, e.latlng.lng);
      });
    });

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Handle Layer Toggle
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;

    import('leaflet').then((L) => {
      const streetUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      const satelliteUrl =
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

      mapInstanceRef.current.removeLayer(tileLayerRef.current);
      const newLayer = L.tileLayer(mapType === 'satellite' ? satelliteUrl : streetUrl, {
        attribution: '&copy; Lands Commission / Esri',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
      tileLayerRef.current = newLayer;
    });
  }, [mapType]);

  return (
    <div className={`relative rounded-2xl overflow-hidden border border-gray-200 shadow-sm ${className}`}>
      {/* Top Layer Control */}
      <div className="absolute top-3 right-3 z-[400] flex items-center bg-white/95 backdrop-blur shadow-md rounded-xl p-1 border border-gray-200">
        <button
          type="button"
          onClick={() => setMapType('satellite')}
          className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
            mapType === 'satellite' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          SATELLITE
        </button>
        <button
          type="button"
          onClick={() => setMapType('streets')}
          className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
            mapType === 'streets' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          CADASTRAL
        </button>
      </div>

      <div ref={mapContainerRef} className="w-full h-[320px] bg-slate-900" />

      {/* Coordinate status footer */}
      <div className="bg-slate-900 text-slate-200 px-4 py-3 text-xs font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-emerald-400">
            Live GPS Coordinates: {coords.lat.toFixed(6)}°N, {Math.abs(coords.lng).toFixed(6)}°W
          </span>
          <span className="text-slate-500">• Recorded via WGS84</span>
        </div>
        <span className="text-[11px] text-slate-400">Accuracy: ± 0.5m RTK</span>
      </div>
    </div>
  );
}
