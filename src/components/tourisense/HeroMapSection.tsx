'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";

import {
  Marker,
  Popup,
  Circle,
  TileLayer
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  MapPin,
  Users,
  TrendingUp,
  TrendingDown,
  Minus,
  Brain,
  GraduationCap,
  BarChart3,
  Clock,
  Star,
  Navigation,
  Compass
} from "lucide-react";

import type { PointOfInterest, CrowdLevel } from "@/types/tourisense";

import {
  crowdLevelColors,
  categoryIcons
} from "@/types/tourisense";

import {
  bambergPOIs,
  currentContext
} from "@/lib/data/bambergData";

const HeroMap = dynamic(() => import("./HeroMap"), { ssr: false });

interface HeroMapSectionProps {
  onPOISelect: (poi: PointOfInterest | null) => void;
  onExploreMore: () => void;
}

const createIcon = (level: CrowdLevel, category: string) => {

  const colors: Record<CrowdLevel, string> = {
    low: "#16a34a",
    moderate: "#65a30d",
    high: "#ca8a04",
    very_high: "#ea580c",
    extreme: "#dc2626",
  };

  const emoji = categoryIcons[category as keyof typeof categoryIcons] || "📍";

  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        width:36px;
        height:36px;
        background:${colors[level]};
        border-radius:50%;
        border:3px solid white;
        display:flex;
        align-items:center;
        justify-content:center;
        box-shadow:0 4px 12px rgba(0,0,0,0.2);
      ">
        <span style="font-size:14px;color:white">${emoji}</span>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
  });
};

export function HeroMapSection({
  onPOISelect,
  onExploreMore
}: HeroMapSectionProps) {

  const [hoveredPOI, setHoveredPOI] = useState<PointOfInterest | null>(null);

  const mapCenter: [number, number] = [49.8915, 10.8850];

  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* MAP BACKGROUND */}

      <div className="absolute inset-0 z-0 opacity-90">

        <HeroMap center={mapCenter} zoom={14}>

          <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />

          {bambergPOIs.slice(0, 12).map((poi) => (

            <div key={poi.id}>

              <Circle
                center={[poi.location.lat, poi.location.lng]}
                radius={poi.currentCrowd.percentage * 2.5}
                pathOptions={{
                  fillColor: crowdLevelColors[poi.currentCrowd.level].hex,
                  fillOpacity: 0.1,
                  stroke: false
                }}
              />

              <Marker
                position={[poi.location.lat, poi.location.lng]}
                icon={createIcon(poi.currentCrowd.level, poi.category)}
                eventHandlers={{
                  click: () => onPOISelect(poi),
                  mouseover: () => setHoveredPOI(poi),
                  mouseout: () => setHoveredPOI(null)
                }}
              >

                <Popup>

                  <div className="min-w-[180px]">

                    <div className="flex items-center gap-2 mb-2">

                      <span className="text-xl">
                        {categoryIcons[poi.category as keyof typeof categoryIcons]}
                      </span>

                      <div>
                        <p className="font-semibold text-sm">{poi.name}</p>

                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400"/>
                          <span className="text-xs">{poi.rating}</span>
                        </div>

                      </div>

                    </div>

                    <div className="flex items-center justify-between text-xs">

                      <span>Crowd</span>

                      <Badge
                        className={`${crowdLevelColors[poi.currentCrowd.level].bg} ${crowdLevelColors[poi.currentCrowd.level].text}`}
                      >
                        {poi.currentCrowd.percentage}%
                      </Badge>

                    </div>

                  </div>

                </Popup>

              </Marker>

            </div>

          ))}

        </HeroMap>

      </div>


      {/* GRADIENT */}

      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent z-10"/>


      {/* CONTENT GRID */}

      <div className="relative z-20 container min-h-screen grid lg:grid-cols-2 items-center gap-12 px-6">

        {/* LEFT */}

        <div className="max-w-xl">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 border border-green-200 mb-6">
            <GraduationCap className="h-4 w-4 text-green-600"/>
            <span className="text-sm font-medium text-green-700">
              Master's Thesis Project
            </span>
          </div>

          <h1 className="text-5xl font-bold mb-3 tracking-tight">

            <span className="bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
              TouriSense.AI
            </span>

          </h1>

          <h2 className="text-2xl font-semibold mb-4">
            Smart Tourist Navigation with Crowd Prediction
          </h2>

          <p className="text-muted-foreground ">
            AI-powered platform predicting crowd intensity at Bamberg tourist hotspots.
          </p>
          <p className="text-muted-foreground mb-6">
                 No real-time visitor data is collected.

                      </p>

          <Card className="w-44 shadow-xl mb-6">

            <CardContent className="flex items-center gap-3">

              <div className="text-2xl">
                {currentContext.weather.icon}
              </div>

              <div>

                <p className="text-xl font-bold">
                  {currentContext.weather.temperature}°C
                </p>

                <p className="text-xs text-muted-foreground">
                  {currentContext.weather.condition}
                </p>

              </div>

            </CardContent>

          </Card>

          <div className="flex gap-3 flex-wrap">

            <Button
              size="lg"
              onClick={onExploreMore}
              className="gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white"
            >
              <Navigation className="h-4 w-4"/>
              Explore Bamberg
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={()=>onPOISelect(bambergPOIs[0])}
            >
              <BarChart3 className="h-4 w-4 mr-2"/>
              View Predictions
            </Button>

            <Button size="lg" variant="outline">
              <Compass className="h-4 w-4 mr-2"/>
              Necessities
            </Button>

          </div>

        </div>


        {/* RIGHT IMAGE */}

        <div className="hidden lg:flex justify-end">

          <Image
            src="/images/bamberg-bgnew.png"
            alt="Bamberg"
            width={650}
            height={650}
            className="object-contain opacity-40"
          />

        </div>

      </div>

    </section>
  );
}