'use client';

import { useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Navigation, ChevronRight } from 'lucide-react';
import type { PointOfInterest, CrowdLevel } from '@/types/tourisense';
import { bambergPOIs } from '@/lib/data/bambergData';
import { categoryIcons } from '@/types/tourisense';

/* ---------------- GREEN CROWD COLORS ---------------- */

const crowdGreenColors: Record<CrowdLevel, string> = {
  low: '#bbf7d0',
  moderate: '#86efac',
  high: '#4ade80',
  very_high: '#22c55e',
  extreme: '#166534',
};

/* ---------------- CUSTOM MARKER ---------------- */

const createIcon = (level: CrowdLevel, category: string) => {
  const emoji = categoryIcons[category as keyof typeof categoryIcons] || '📍';

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 40px;
        height: 40px;
        background: linear-gradient(135deg, ${crowdGreenColors[level]}, ${crowdGreenColors[level]}cc);
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 3px 10px rgba(0,0,0,0.25);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform 0.2s;
      ">
        <div style="transform: rotate(45deg); color: white; font-size: 14px;">${emoji}</div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40],
  });
};

/* ---------------- TYPES ---------------- */

interface MapDashboardProps {
  onPOISelect: (poi: PointOfInterest | null) => void;
  selectedPOI: PointOfInterest | null;
}

/* ---------------- FLY TO SELECTED POI ---------------- */

function MapFlyTo({ center }: { center: [number, number] }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(center, 16, { duration: 0.8 });
  }, [center, map]);

  return null;
}

/* ---------------- COMPONENT ---------------- */

export function MapDashboard({ onPOISelect, selectedPOI }: MapDashboardProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const mapCenter: [number, number] = useMemo(() => {
    if (selectedPOI) {
      return [selectedPOI.location.lat, selectedPOI.location.lng];
    }
    return [49.8915, 10.885]; // Bamberg center
  }, [selectedPOI]);

  const navigateToMaps = (poi: PointOfInterest) => {
    window.open(
      `https://www.google.com/maps?q=${poi.location.lat},${poi.location.lng}`,
      '_blank'
    );
  };

  if (!isLoaded) {
    return (
      <div className="h-[450px] flex items-center justify-center bg-muted/30">
        <div className="animate-pulse text-muted-foreground">
          Loading map...
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[450px] md:h-[500px]">

      {/* LEGEND */}

      <div className="absolute top-3 left-3 z-[1000] bg-white/95 dark:bg-card/95 backdrop-blur rounded-xl border border-green-100 dark:border-green-800 p-3 shadow-lg">
        <p className="text-xs font-medium mb-2 text-muted-foreground">
          Crowd Level
        </p>

        <div className="flex gap-3">

          {[
            { level: 'low', label: 'Quiet' },
            { level: 'moderate', label: 'Light' },
            { level: 'high', label: 'Busy' },
            { level: 'very_high', label: 'Crowded' },
          ].map(({ level, label }) => (
            <div key={level} className="flex items-center gap-1">

              <div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor:
                    crowdGreenColors[level as CrowdLevel],
                }}
              />

              <span className="text-[11px]">{label}</span>

            </div>
          ))}

        </div>
      </div>

      {/* TAP HINT */}

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[1000] bg-black/70 text-white text-xs px-3 py-1.5 rounded-full">
        👆 Tap a marker to see details
      </div>

      {/* MAP */}

      <MapContainer
        center={mapCenter}
        zoom={14}
        className="h-full w-full rounded-2xl overflow-hidden"
        zoomControl={false}
      >

        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />

        {selectedPOI && <MapFlyTo center={mapCenter} />}

        {bambergPOIs.map((poi) => (

          <div key={poi.id}>

            {/* CROWD RADIUS */}

            <Circle
              center={[poi.location.lat, poi.location.lng]}
              radius={poi.currentCrowd.percentage * 2}
              pathOptions={{
                fillColor: crowdGreenColors[poi.currentCrowd.level],
                fillOpacity: 0.18,
                stroke: false,
              }}
            />

            {/* MARKER */}

            <Marker
              position={[poi.location.lat, poi.location.lng]}
              icon={createIcon(poi.currentCrowd.level, poi.category)}
              eventHandlers={{
                click: () => onPOISelect(poi),
              }}
            />

          </div>

        ))}

      </MapContainer>

    </div>
  );
}