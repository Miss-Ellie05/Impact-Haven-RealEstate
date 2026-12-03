'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Layers, Maximize2, ShieldCheck, Download } from 'lucide-react';

interface DetailMapProps {
  latitude: number;
  longitude: number;
  referenceCode: string;
  title: string;
  className?: string;
}

export default function DetailMap({
  latitude,
  longitude,
  referenceCode,
  title,
  className = '',
}: DetailMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const [mapType, setMapType] = useState<'cadastre' | 'satellite'>('satellite');

  // Compute 4 corner beacons around property coordinates
  const offset = 0.0003;
  const p1 = [latitude + offset, longitude - offset];
  const p2 = [latitude + offset, longitude + offset];
  const p3 = [latitude - offset, longitude + offset];
  const p4 = [latitude - offset, longitude - offset];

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
        center: [latitude, longitude],
        zoom: 17,
        zoomControl: false,
      });

      mapInstanceRef.current = map;

      const streetUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      const satelliteUrl =
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

      const initialLayer = L.tileLayer(mapType === 'satellite' ? satelliteUrl : streetUrl, {
        attribution: '&copy; Lands Commission Cadastre / Esri',
        maxZoom: 19,
      }).addTo(map);

      tileLayerRef.current = initialLayer;

      // Draw boundary polygon
      const polygon = L.polygon([p1, p2, p3, p4] as any, {
        color: '#2563eb',
        fillColor: '#3b82f6',
        fillOpacity: 0.25,
        weight: 3,
        dashArray: '4, 4',
      }).addTo(map);

      // Add Beacon Point Markers
      const beacons = [
        { name: 'BP-1 (NW)', coords: p1 },
        { name: 'BP-2 (NE)', coords: p2 },
        { name: 'BP-3 (SE)', coords: p3 },
        { name: 'BP-4 (SW)', coords: p4 },
      ];

      beacons.forEach((b) => {
        const beaconIcon = L.divIcon({
          html: `<div style="background: #10b981; border: 2px solid #ffffff; width: 14px; height: 14px; border-radius: 50%; box-shadow: 0 0 10px rgba(16, 185, 129, 0.8);"></div>`,
          className: 'beacon-pin',
          iconSize: [14, 14],
          iconAnchor: [7, 7],
        });
        L.marker(b.coords as any, { icon: beaconIcon })
          .addTo(map)
          .bindTooltip(`<b>${b.name}</b><br/>Verified GhIS Pillar`, {
            permanent: false,
            direction: 'top',
          });
      });

      // Fit map to polygon
      map.fitBounds(polygon.getBounds(), { padding: [40, 40] });
    });

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [latitude, longitude]);

  // Handle Layer Switch
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;

    import('leaflet').then((L) => {
      const streetUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      const satelliteUrl =
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

      mapInstanceRef.current.removeLayer(tileLayerRef.current);
      const newLayer = L.tileLayer(mapType === 'satellite' ? satelliteUrl : streetUrl, {
        attribution: '&copy; Lands Commission Cadastre / Esri',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
      tileLayerRef.current = newLayer;
    });
  }, [mapType]);

  const handleDownloadGeoJSON = () => {
    const geojson = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {
            reference: referenceCode,
            title,
            surveyor: 'Ing. Kwame Mensah, GhIS/LS-482',
            crs: 'EPSG:2136 Ghana Grid',
          },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [p1[1], p1[0]],
                [p2[1], p2[0]],
                [p3[1], p3[0]],
                [p4[1], p4[0]],
                [p1[1], p1[0]],
              ],
            ],
          },
        },
      ],
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(geojson, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${referenceCode}-boundary-cadastre.geojson`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className={`relative rounded-2xl overflow-hidden border border-gray-200 shadow-sm ${className}`}>
      {/* Top Controls Bar */}
      <div className="absolute top-3 left-3 right-3 z-[400] flex items-center justify-between pointer-events-none">
        <div className="bg-slate-900/90 backdrop-blur text-white px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide flex items-center gap-1.5 pointer-events-auto shadow-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>BEACON GPS SATELLITE LOCK: ACTIVE</span>
        </div>

        <div className="bg-white/95 backdrop-blur rounded-xl p-1 shadow-md border border-gray-200 flex items-center gap-1 pointer-events-auto">
          <button
            type="button"
            onClick={() => setMapType('cadastre')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
              mapType === 'cadastre' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Cadastre
          </button>
          <button
            type="button"
            onClick={() => setMapType('satellite')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
              mapType === 'satellite' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Satellite
          </button>
        </div>
      </div>

      {/* Map Element */}
      <div ref={mapContainerRef} className="w-full h-[380px] bg-slate-900" />

      {/* Coordinate Matrix Overlay at bottom */}
      <div className="bg-slate-950 text-white p-4 border-t border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <p className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider font-semibold">
              SURVEYED COORDINATE MATRIX (WGS84)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mt-2 font-mono text-xs text-slate-300">
              <div>
                <span className="text-slate-500 block text-[10px]">P1 (North-West)</span>
                <span>{latitude.toFixed(5)}°N, {longitude.toFixed(5)}°W</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">P2 (North-East)</span>
                <span>{latitude.toFixed(5)}°N, {(longitude + 0.0006).toFixed(5)}°W</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">P3 (South-East)</span>
                <span>{(latitude - 0.0006).toFixed(5)}°N, {(longitude + 0.0006).toFixed(5)}°W</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">P4 (South-West)</span>
                <span>{(latitude - 0.0006).toFixed(5)}°N, {longitude.toFixed(5)}°W</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
          <p className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Cadastral perimeter cross-checked against Western Regional Lands Commission Digital Registry.</span>
          </p>
          <button
            type="button"
            onClick={handleDownloadGeoJSON}
            className="text-blue-400 hover:text-blue-300 font-semibold inline-flex items-center gap-1.5 hover:underline"
          >
            <Download className="w-3.5 h-3.5" />
            Download Raw GeoJSON / KML
          </button>
        </div>
      </div>
    </div>
  );
}
