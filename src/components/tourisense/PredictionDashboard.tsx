'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Clock,
  Navigation,
  Sun,
  Cloud,
  CloudRain,
  MapPin,
  Sparkles,
  Wand2,
  Users
} from 'lucide-react';

import type { PointOfInterest } from '@/types/tourisense';
import { bambergPOIs, currentContext } from '@/lib/data/bambergData';
import { categoryIcons } from '@/types/tourisense';

/* ---------------- MAP ---------------- */

const MapDashboard = dynamic(
  () =>
    import('@/components/tourisense/MapDashboard').then((mod) => ({
      default: mod.MapDashboard,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="h-[400px] flex items-center justify-center bg-muted/30 rounded-2xl">
        <div className="text-center space-y-3">
          <motion.div
            className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-green-400 to-emerald-500"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
          <p className="text-muted-foreground text-sm">Loading map...</p>
        </div>
      </div>
    ),
  }
);

/* ---------------- TYPES ---------------- */

export interface PredictionDashboardProps {
  selectedPOI: PointOfInterest | null;
  setSelectedPOI: (poi: PointOfInterest | null) => void;
}

type HourData = {
  hour: number;
  label: string;
  percentage: number;
  isNow: boolean;
};

/* ---------------- CROWD GENERATOR ---------------- */

function generateHourlyPrediction(
  currentLevel: string,
  currentTrend: string
): HourData[] {
  const hours: HourData[] = [];

  const basePattern = [
    15, 20, 35, 55, 75, 90, 85, 70, 50, 35, 25, 20, 30, 50, 70,
  ];

  for (let i = 0; i < basePattern.length; i++) {
    const hour = i + 6;
    let percentage = basePattern[i];

    if (currentLevel === 'low') percentage = Math.max(10, percentage - 20);
    if (currentLevel === 'very_high') percentage = Math.min(100, percentage + 15);

    if (currentTrend === 'increasing')
      percentage = Math.min(100, percentage + 10);

    if (currentTrend === 'decreasing')
      percentage = Math.max(5, percentage - 10);

    percentage = Math.max(
      5,
      Math.min(100, percentage + (Math.random() - 0.5) * 10)
    );

    hours.push({
      hour,
      label: `${hour.toString().padStart(2, '0')}:00`,
      percentage: Math.round(percentage),
      isNow: hour === new Date().getHours(),
    });
  }

  return hours;
}

/* ---------------- HELPERS ---------------- */
function getCrowdColor(percentage: number) {
  if (percentage < 25) return 'bg-green-200';
  if (percentage < 40) return 'bg-green-300';
  if (percentage < 55) return 'bg-green-400';
  if (percentage < 70) return 'bg-green-500';
  if (percentage < 85) return 'bg-green-600';
  return 'bg-green-700';
}

function getCrowdText(percentage: number) {
  if (percentage < 30) return 'Quiet';
  if (percentage < 50) return 'Light';
  if (percentage < 70) return 'Moderate';
  if (percentage < 85) return 'Busy';
  return 'Crowded';
}

function getWeatherIcon() {
  switch (currentContext.weather.condition) {
    case 'sunny':
      return <Sun className="h-5 w-5 text-yellow-500" />;
    case 'cloudy':
      return <Cloud className="h-5 w-5 text-gray-500" />;
    case 'rainy':
      return <CloudRain className="h-5 w-5 text-blue-500" />;
    default:
      return <Sun className="h-5 w-5 text-yellow-500" />;
  }
}

/* ---------------- COMPONENT ---------------- */

export function PredictionDashboard({
  selectedPOI,
  setSelectedPOI,
}: PredictionDashboardProps) {
  const hourlyPrediction = useMemo(() => {
    if (!selectedPOI)
      return generateHourlyPrediction('moderate', 'stable');

    return generateHourlyPrediction(
      selectedPOI.currentCrowd.level,
      selectedPOI.currentCrowd.trend
    );
  }, [selectedPOI]);

  const bestTime = useMemo(() => {
    const quietHours = hourlyPrediction.filter((h) => h.percentage < 40);

    if (!quietHours.length) return null;

    const sorted = [...quietHours].sort(
      (a, b) => a.percentage - b.percentage
    );

    return {
      bestHour: sorted[0],
    };
  }, [hourlyPrediction]);

  const navigateToMaps = (poi: PointOfInterest) => {
    window.open(
      `https://www.google.com/maps?q=${poi.location.lat},${poi.location.lng}`,
      '_blank'
    );
  };

  return (
    <section className="py-6 bg-gradient-to-b from-background to-green-50/20 dark:to-green-950/10">
      <div className="container max-w-7xl">

        {/* HEADER */}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">

          <div>
            <h2 className="text-2xl font-bold">
              Explore <span className="text-green-600">Bamberg</span>
            </h2>
            <p className="text-muted-foreground text-sm">
              Tap on the map to discover places 
            </p>
          </div>

          <div className="flex items-center gap-3">

            <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-card rounded-xl shadow-sm border">
              {getWeatherIcon()}
              <span className="font-medium">
                {currentContext.weather.temperature}°C
              </span>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 bg-green-100 dark:bg-green-900/30 rounded-xl">
              <Clock className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-700 dark:text-green-300">
                {new Date().toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>

          </div>

        </div>

        {/* MAIN GRID */}

        <div className="grid lg:grid-cols-4 gap-6">

          <div className="lg:col-span-3">
            <Card className="overflow-hidden border-green-200 dark:border-green-800 shadow-lg">
              <MapDashboard
                onPOISelect={setSelectedPOI}
                selectedPOI={selectedPOI}
              />
            </Card>
          </div>

          <div className="space-y-4">

            <Card className="border-green-200 dark:border-green-800">
              <CardContent className="p-4">

                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-green-500" />
                  Popular Places
                </h3>

                <div className="space-y-2">

                  {bambergPOIs.slice(0, 5).map((poi) => (

                    <button
                      key={poi.id}
                      onClick={() => setSelectedPOI(poi)}
                      className={`w-full flex items-center gap-3 p-2 rounded-lg transition-all ${
                        selectedPOI?.id === poi.id
                          ? 'bg-green-100 dark:bg-green-900/30 ring-2 ring-green-500'
                          : 'hover:bg-muted/50'
                      }`}
                    >

                      <span className="text-lg">
                        {categoryIcons[
                          poi.category as keyof typeof categoryIcons
                        ]}
                      </span>

                      <div className="flex-1 text-left min-w-0">
                        <p className="font-medium text-sm truncate">
                          {poi.name}
                        </p>
                      </div>

                    </button>

                  ))}

                </div>

              </CardContent>
            </Card>

          </div>

        </div>

        {/* SELECTED POI */}

        <AnimatePresence>

          {selectedPOI && (

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="mt-6"
            >

              <Card className="border-green-200 dark:border-green-800 shadow-lg">

                <div className="p-6 space-y-6">

                  <div className="flex items-center justify-between">

                    <div>
                      <h3 className="text-xl font-bold">{selectedPOI.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {selectedPOI.name_de}
                      </p>
                    </div>

                    <Button
                      onClick={() => navigateToMaps(selectedPOI)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Navigation className="h-4 w-4 mr-2" />
                      Navigate
                    </Button>

                  </div>

                  {/* CROWD GRAPH */}

                  <div className="bg-muted/30 rounded-xl p-4">

                    <div className="flex items-end gap-1 h-24">

                      {hourlyPrediction.map((hour, index) => (

                        <motion.div
                          key={index}
                          initial={{ height: 0 }}
                          animate={{ height: `${hour.percentage}%` }}
                          transition={{ delay: index * 0.03 }}
                          className={`flex-1 rounded-t-sm ${
                            getCrowdColor(hour.percentage)
                          }`}
                        />

                      ))}

                    </div>

                  </div>

                  {/* INFO CARDS */}

                  <div className="grid grid-cols-3 gap-3">

                    <div className="text-center p-3 rounded-xl bg-green-50 dark:bg-green-900/20">
                      <p className="font-bold text-green-700 dark:text-green-300">
                        {getCrowdText(selectedPOI.currentCrowd.percentage)}
                      </p>
                      <p className="text-xs text-muted-foreground">Right Now</p>
                    </div>

                    <div className="text-center p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20">
                      <Users className="h-5 w-5 mx-auto text-blue-500 mb-1" />
                      <p className="font-bold">
                        {selectedPOI.currentCrowd.count}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Visitors
                      </p>
                    </div>

                    <div className="text-center p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20">
                      <Wand2 className="h-5 w-5 mx-auto text-amber-500 mb-1" />
                      <p className="font-bold">
                        {bestTime?.bestHour.label || 'Morning'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Best Time
                      </p>
                    </div>

                  </div>

                </div>

                <div className="px-6 pb-4">

                  <Button
                    variant="ghost"
                    onClick={() => setSelectedPOI(null)}
                    className="w-full text-muted-foreground"
                  >
                    Close details
                  </Button>

                </div>

              </Card>

            </motion.div>

          )}

        </AnimatePresence>

      </div>
    </section>
  );
}