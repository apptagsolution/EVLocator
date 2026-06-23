'use client';

import { useEffect, useRef } from 'react';
import type { StationWithOperator } from '@/lib/database.types';

interface InteractiveMapProps {
  stations: StationWithOperator[];
  center?: [number, number];
  zoom?: number;
}

export default function InteractiveMap({ stations, center = [22.3072, 72.8634], zoom = 7 }: InteractiveMapProps) {
  const mapRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    // 1. Load Leaflet CSS
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // 2. Load Leaflet JS
    if (!document.getElementById('leaflet-js')) {
      const script = document.createElement('script');
      script.id = 'leaflet-js';
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      script.onload = initMap;
      document.head.appendChild(script);
    } else {
      // If already loaded, wait briefly and init
      const checkL = setInterval(() => {
        if ((window as any).L) {
          clearInterval(checkL);
          initMap();
        }
      }, 100);
    }

    function initMap() {
      const L = (window as any).L;
      if (!L || !containerRef.current) return;

      // Clean up existing map instance
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }

      // Determine center: if stations exist, center on the first one or calculate average
      let mapCenter = center;
      if (stations.length > 0) {
        const validStations = stations.filter(s => s.lat && s.lng);
        if (validStations.length > 0) {
          mapCenter = [validStations[0].lat, validStations[0].lng];
        }
      }

      const map = L.map(containerRef.current).setView(mapCenter, stations.length > 0 ? 11 : zoom);
      mapRef.current = map;

      // Add OpenStreetMap tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      // Clear old markers
      markersRef.current.forEach(m => m.remove());
      markersRef.current = [];

      // Add markers for each station
      stations.forEach((station) => {
        if (!station.lat || !station.lng) return;

        const popupContent = `
          <div style="font-family: 'Inter', sans-serif; padding: 4px; min-width: 180px;">
            <h4 style="margin: 0 0 4px 0; font-weight: 700; color: #111827; font-size: 14px;">${station.name}</h4>
            <p style="margin: 0 0 8px 0; font-size: 11px; color: #6B7280; line-height: 1.4;">${station.address}</p>
            <div style="display: flex; gap: 6px; font-size: 10px; font-weight: 600; margin-bottom: 8px;">
              <span style="color: #16A34A; background: #DCFCE7; padding: 2px 6px; border-radius: 4px;">${station.power_kw ? station.power_kw + ' kW' : 'AC'}</span>
              <span style="color: #3B82F6; background: #DBEAFE; padding: 2px 6px; border-radius: 4px;">${station.charger_types[0] || 'Type 2'}</span>
            </div>
            <a href="/charging-station/${station.slug}" style="display: inline-block; font-size: 11px; color: #16A34A; text-decoration: none; font-weight: 700;">View Details &rarr;</a>
          </div>
        `;

        // Create a basic marker
        const marker = L.marker([station.lat, station.lng])
          .addTo(map)
          .bindPopup(popupContent);
        
        markersRef.current.push(marker);
      });

      // Fit bounds if multiple stations
      if (stations.length > 1) {
        try {
          const group = new L.featureGroup(markersRef.current);
          map.fitBounds(group.getBounds().pad(0.1));
        } catch (err) {
          console.error('Error fitting bounds:', err);
        }
      }
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [stations, center, zoom]);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        width: '100%', 
        height: '100%', 
        minHeight: '300px', 
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        border: '1px solid #E5E7EB',
        zIndex: 1
      }} 
    />
  );
}
