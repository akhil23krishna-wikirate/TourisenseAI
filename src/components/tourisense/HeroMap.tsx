'use client';

import { MapContainer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function HeroMap({
  children,
  center,
  zoom
}: any) {

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      zoomControl={false}
      attributionControl={false}
      className="h-full w-full"
    >
      {children}
    </MapContainer>
  );
}