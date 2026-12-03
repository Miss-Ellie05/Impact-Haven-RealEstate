'use client';

import React, { useEffect, useRef, useState } from 'react';
import { PropertyWithDetails } from '@/types';
import { Layers, ZoomIn, ZoomOut, Compass } from 'lucide-react';

interface PropertyMapProps {
  properties: PropertyWithDetails[];
  selectedPropertyId?: string | null;
  hoveredPropertyId?: string | null;
  onSelectProperty?: (id: string) => void;
  className?: string;
}

export default function PropertyMap({
  properties,
  selectedPropertyId,
  hoveredPropertyId,
  onSelectProperty,
  className = '',
}: PropertyMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<{ [key: string]: any }>({});
  const tileLayerRef = useRef<any>(null);
  const [mapType, setMapType] = useState<'streets' | 'satellite'>('streets');
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize Leaflet Map
  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return;

    let isMounted = true;

    import('leaflet').then((L) => {
      if (!isMounted || !mapContainerRef.current) return;

      // Clean up previous instance if any
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      // Default center: Ghana between Accra and Takoradi (approx Takoradi 4.9387, -1.7491)
      const centerLat = properties.length > 0 ? properties[0].latitude : 4.9387;
      const centerLng = properties.length > 0 ? properties[0].longitude : -1.7491;

      const map = L.map(mapContainerRef.current, {
        center: [centerLat, centerLng],
        zoom: 12,
        zoomControl: false,
      });

      mapInstanceRef.current = map;

      // Street tiles: OpenStreetMap
      // Satellite tiles: Esri World Imagery
      const streetUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      const satelliteUrl =
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

      const initialLayer = L.tileLayer(mapType === 'satellite' ? satelliteUrl : streetUrl, {
        attribution: '&copy; OpenStreetMap contributors / Esri Cadastre',
        maxZoom: 19,
      }).addTo(map);

      tileLayerRef.current = initialLayer;
      setIsLoaded(true);
    });

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Handle Layer Toggle (Street vs Satellite)
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;

    import('leaflet').then((L) => {
      const streetUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      const satelliteUrl =
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

      mapInstanceRef.current.removeLayer(tileLayerRef.current);

      const newLayer = L.tileLayer(mapType === 'satellite' ? satelliteUrl : streetUrl, {
        attribution: '&copy; OpenStreetMap / Esri Cadastre',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);

      tileLayerRef.current = newLayer;
    });
  }, [mapType]);

  // Update Markers when properties change
  useEffect(() => {
    if (!mapInstanceRef.current || !isLoaded) return;

    import('leaflet').then((L) => {
      const map = mapInstanceRef.current;

      // Clear existing markers
      Object.values(markersRef.current).forEach((marker: any) => {
        map.removeLayer(marker);
      });
      markersRef.current = {};

      const bounds = L.latLngBounds([]);

      properties.forEach((prop) => {
        if (!prop.latitude || !prop.longitude) return;

        const isSoldOut = prop.status === 'sold_out';
        const isSelected = selectedPropertyId === prop.id;

        // Price formatting: GHS 420K or GHS 3.4M
        const formattedPrice =
          prop.price >= 1000000
            ? `GHS ${(prop.price / 1000000).toFixed(1)}M`
            : `GHS ${(prop.price / 1000).toFixed(0)}K`;

        const html = isSoldOut
          ? `<div class="haven-marker-sold ${isSelected ? 'ring-2 ring-white scale-110' : ''}">
               <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
               <span>Sold</span>
             </div>`
          : `<div class="haven-marker-pill ${isSelected ? 'active ring-2 ring-blue-500 scale-110' : ''}">
               <span class="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
               <span>${formattedPrice}</span>
             </div>`;

        const customIcon = L.divIcon({
          html,
          className: 'custom-leaflet-marker',
          iconSize: [80, 30],
          iconAnchor: [40, 15],
        });

        const marker = L.marker([prop.latitude, prop.longitude], { icon: customIcon }).addTo(map);

        marker.on('click', () => {
          if (onSelectProperty) {
            onSelectProperty(prop.id);
          }
        });

        // Add Popup
        const coverImg = prop.media.find((m) => m.is_cover)?.file_url || prop.media[0]?.file_url;
        const popupContent = `
          <div style="width: 200px; font-family: inherit;">
            <div style="height: 100px; background-image: url('${coverImg}'); background-size: cover; background-position: center; border-radius: 8px 8px 0 0; position: relative;">
              ${
                isSoldOut
                  ? '<span style="position: absolute; top: 6px; left: 6px; background: #0f172a; color: #fff; font-size: 9px; font-weight: bold; padding: 2px 6px; border-radius: 4px;">SOLD OUT</span>'
                  : '<span style="position: absolute; top: 6px; left: 6px; background: #10b981; color: #fff; font-size: 9px; font-weight: bold; padding: 2px 6px; border-radius: 4px;">VERIFIED</span>'
              }
            </div>
            <div style="padding: 10px;">
              <p style="font-weight: 700; font-size: 13px; margin: 0 0 2px 0; color: #0f172a;">${
                prop.title
              }</p>
              <p style="font-size: 11px; color: #64748b; margin: 0 0 6px 0;">${prop.neighborhood}, ${
          prop.city
        }</p>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-weight: 800; font-size: 12px; color: #2563eb;">GHS ${prop.price.toLocaleString()}</span>
                <span style="font-size: 10px; font-weight: 600; color: #059669;">${
                  prop.reference_code
                }</span>
              </div>
            </div>
          </div>
        `;

        marker.bindPopup(popupContent, {
          closeButton: false,
          offset: [0, -10],
        });

        markersRef.current[prop.id] = marker;
        bounds.extend([prop.latitude, prop.longitude]);
      });

      if (properties.length > 0 && bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
      }
    });
  }, [properties, isLoaded]);

  // Center on selected property
  useEffect(() => {
    if (!selectedPropertyId || !mapInstanceRef.current || !markersRef.current[selectedPropertyId])
      return;
    const marker = markersRef.current[selectedPropertyId];
    const latLng = marker.getLatLng();
    mapInstanceRef.current.flyTo(latLng, 14, { duration: 0.8 });
    marker.openPopup();
  }, [selectedPropertyId]);

  // Pulse marker when card is hovered on the left list
  useEffect(() => {
    if (!markersRef.current) return;
    Object.entries(markersRef.current).forEach(([id, marker]: [string, any]) => {
      const el = marker.getElement ? marker.getElement() : null;
      if (el) {
        const pill = el.querySelector('.haven-marker-pill');
        if (pill) {
          if (id === hoveredPropertyId) {
            pill.classList.add('pulse');
          } else {
            pill.classList.remove('pulse');
          }
        }
      }
    });
  }, [hoveredPropertyId]);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) mapInstanceRef.current.zoomIn();
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) mapInstanceRef.current.zoomOut();
  };

  return (
    <div className={`relative w-full h-full bg-slate-100 overflow-hidden ${className}`}>
      <div ref={mapContainerRef} className="w-full h-full" />

      {/* Map Control: Satellite / Map Switcher */}
      <div className="absolute top-4 right-4 z-[400] flex items-center bg-white/95 backdrop-blur shadow-md rounded-xl p-1 border border-gray-200">
        <button
          type="button"
          onClick={() => setMapType('streets')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
            mapType === 'streets'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Cadastre Map
        </button>
        <button
          type="button"
          onClick={() => setMapType('satellite')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
            mapType === 'satellite'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Satellite
        </button>
      </div>

      {/* Map Zoom Controls */}
      <div className="absolute bottom-6 right-4 z-[400] flex flex-col gap-1.5 bg-white/95 backdrop-blur shadow-md rounded-xl p-1 border border-gray-200">
        <button
          type="button"
          onClick={handleZoomIn}
          className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-lg font-bold"
          title="Zoom in"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <div className="h-[1px] bg-gray-200 mx-1" />
        <button
          type="button"
          onClick={handleZoomOut}
          className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-lg font-bold"
          title="Zoom out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
      </div>

      {/* Cadastral Coordinate Indicator */}
      <div className="absolute bottom-6 left-4 z-[400] bg-slate-900/80 backdrop-blur text-white text-[10px] font-mono px-3 py-1.5 rounded-lg border border-slate-700/60 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Ghana Cadastre Datum: WGS84 • EPSG:2136</span>
      </div>
    </div>
  );
}
