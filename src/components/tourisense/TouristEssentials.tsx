'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Navigation,
  X,
  Phone,
  Clock,
  MapPin,
  AlertTriangle,
  LocateFixed
} from 'lucide-react';

// Necessity types
export interface Necessity {
  id: string;
  category: NecessityCategory;
  name: string;
  name_de: string;
  location: { lat: number; lng: number };
  address: string;
  openingHours?: string;
  phone?: string;
  notes?: string;
  is24h?: boolean;
}

export type NecessityCategory = 'toilet' | 'water' | 'hospital' | 'police' | 'pharmacy' | 'atm' | 'parking' | 'information';

// Necessity categories configuration
export const necessityCategories: Record<NecessityCategory, {
  icon: string;
  label: string;
  label_de: string;
  color: string;
  description: string;
  priority: number;
}> = {
  toilet: {
    icon: '🚻',
    label: 'Restrooms',
    label_de: 'Toiletten',
    color: '#3b82f6',
    description: 'Public toilets nearby',
    priority: 1,
  },
  water: {
    icon: '💧',
    label: 'Free Water',
    label_de: 'Trinkwasser',
    color: '#06b6d4',
    description: 'Drinking water fountains',
    priority: 2,
  },
  hospital: {
    icon: '🏥',
    label: 'Hospitals',
    label_de: 'Krankenhäuser',
    color: '#ef4444',
    description: 'Medical emergencies',
    priority: 3,
  },
  police: {
    icon: '👮',
    label: 'Police',
    label_de: 'Polizei',
    color: '#1e40af',
    description: 'Police stations',
    priority: 4,
  },
  pharmacy: {
    icon: '💊',
    label: 'Pharmacies',
    label_de: 'Apotheken',
    color: '#22c55e',
    description: 'Medicine and first aid',
    priority: 5,
  },
  atm: {
    icon: '🏧',
    label: 'ATMs',
    label_de: 'Geldautomaten',
    color: '#f59e0b',
    description: 'Cash withdrawal',
    priority: 6,
  },
  parking: {
    icon: '🅿️',
    label: 'Parking',
    label_de: 'Parkplätze',
    color: '#8b5cf6',
    description: 'Parking areas',
    priority: 7,
  },
  information: {
    icon: 'ℹ️',
    label: 'Tourist Info',
    label_de: 'Touristeninfo',
    color: '#ec4899',
    description: 'Visitor centers',
    priority: 8,
  },
};

// Bamberg necessities data
export const bambergNecessities: Necessity[] = [
  // Toilets
  {
    id: 'toilet-domplatz',
    category: 'toilet',
    name: 'Domplatz Public Toilet',
    name_de: 'Domplatz öffentliche Toilette',
    location: { lat: 49.8905, lng: 10.8842 },
    address: 'Domplatz 1, 96049 Bamberg',
    openingHours: '08:00 - 20:00',
    notes: '0.50€ fee',
  },
  {
    id: 'toilet-rathaus',
    category: 'toilet',
    name: 'Rathaus Public Toilet',
    name_de: 'Rathaus öffentliche Toilette',
    location: { lat: 49.8918, lng: 10.8852 },
    address: 'Maximilianplatz 3, 96047 Bamberg',
    openingHours: '08:00 - 20:00',
    notes: '0.50€ fee',
  },
  {
    id: 'toilet-bahnhof',
    category: 'toilet',
    name: 'Central Station Toilet',
    name_de: 'Bahnhof Toilette',
    location: { lat: 49.8965, lng: 10.9010 },
    address: 'Bahnhofsplatz 1, 96047 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    notes: '1€ fee',
  },
  {
    id: 'toilet-hain',
    category: 'toilet',
    name: 'Hain Park Toilet',
    name_de: 'Hainpark Toilette',
    location: { lat: 49.8875, lng: 10.8935 },
    address: 'Hainstraße, 96047 Bamberg',
    openingHours: '08:00 - 18:00',
    notes: 'Free',
  },

  // Water Fountains
  {
    id: 'water-domplatz',
    category: 'water',
    name: 'Domplatz Fountain',
    name_de: 'Domplatz Brunnen',
    location: { lat: 49.8908, lng: 10.8845 },
    address: 'Domplatz, 96049 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    notes: 'Drinking water quality',
  },
  {
    id: 'water-maxplatz',
    category: 'water',
    name: 'Maxplatz Fountain',
    name_de: 'Maxplatz Brunnen',
    location: { lat: 49.8935, lng: 10.8840 },
    address: 'Maxplatz, 96047 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    notes: 'Drinking water quality',
  },
  {
    id: 'water-hain',
    category: 'water',
    name: 'Hain Park Fountain',
    name_de: 'Hainpark Brunnen',
    location: { lat: 49.8870, lng: 10.8925 },
    address: 'Hainpark, 96047 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    notes: 'Drinking water quality',
  },
  {
    id: 'water-michaelsberg',
    category: 'water',
    name: 'Michaelsberg Fountain',
    name_de: 'Michaelsberg Brunnen',
    location: { lat: 49.8925, lng: 10.8810 },
    address: 'Michaelsberg, 96049 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    notes: 'Drinking water quality',
  },

  // Hospitals
  {
    id: 'hospital-social',
    category: 'hospital',
    name: 'Sozialstiftung Bamberg',
    name_de: 'Sozialstiftung Bamberg',
    location: { lat: 49.8820, lng: 10.8750 },
    address: 'Buger Straße 80, 96049 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    phone: '+49 951 5090',
    notes: 'Emergency department available',
  },
  {
    id: 'hospital-marienkrankenhaus',
    category: 'hospital',
    name: 'Marienkrankenhaus Bamberg',
    name_de: 'Marienkrankenhaus Bamberg',
    location: { lat: 49.8780, lng: 10.9020 },
    address: 'Müllerstraße 15, 96050 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    phone: '+49 951 5030',
    notes: 'Emergency department available',
  },

  // Police
  {
    id: 'police-zentral',
    category: 'police',
    name: 'Bamberg Police Station',
    name_de: 'Polizeiinspektion Bamberg',
    location: { lat: 49.8950, lng: 10.8780 },
    address: 'Laubanger 6, 96052 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    phone: '+49 951 91460',
    notes: 'Emergency: 110',
  },

  // Pharmacies
  {
    id: 'pharmacy-markt',
    category: 'pharmacy',
    name: 'Marktapotheke',
    name_de: 'Marktapotheke',
    location: { lat: 49.8930, lng: 10.8845 },
    address: 'Maxplatz 18, 96047 Bamberg',
    openingHours: 'Mo-Fr 08:00-18:30, Sa 08:00-13:00',
    phone: '+49 951 20809',
  },
  {
    id: 'pharmacy-rosen',
    category: 'pharmacy',
    name: 'Rosen-Apotheke',
    name_de: 'Rosen-Apotheke',
    location: { lat: 49.8900, lng: 10.8830 },
    address: 'Dominikanerstraße 4, 96049 Bamberg',
    openingHours: 'Mo-Fr 08:00-18:30, Sa 08:00-13:00',
    phone: '+49 951 53017',
  },
  {
    id: 'pharmacy-central',
    category: 'pharmacy',
    name: 'Central Apotheke',
    name_de: 'Central Apotheke',
    location: { lat: 49.8960, lng: 10.8990 },
    address: 'Bahnhofsplatz 2, 96047 Bamberg',
    openingHours: 'Mo-Fr 08:00-19:00, Sa 09:00-16:00',
    phone: '+49 951 13143',
  },

  // ATMs
  {
    id: 'atm-sparkasse',
    category: 'atm',
    name: 'Sparkasse ATM',
    name_de: 'Sparkasse Geldautomat',
    location: { lat: 49.8928, lng: 10.8838 },
    address: 'Maximilianplatz 4, 96047 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    notes: 'No fee for Sparkasse cards',
  },
  {
    id: 'atm-volksbank',
    category: 'atm',
    name: 'Volksbank ATM',
    name_de: 'Volksbank Geldautomat',
    location: { lat: 49.8920, lng: 10.8860 },
    address: 'Lange Straße 31, 96047 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
  },
  {
    id: 'atm-bahnhof',
    category: 'atm',
    name: 'Deutsche Bank ATM Station',
    name_de: 'Deutsche Bank Geldautomat',
    location: { lat: 49.8968, lng: 10.9015 },
    address: 'Bahnhofsplatz 1, 96047 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
  },

  // Parking
  {
    id: 'parking-domplatz',
    category: 'parking',
    name: 'Domplatz Parking',
    name_de: 'Parkhaus Domplatz',
    location: { lat: 49.8898, lng: 10.8815 },
    address: 'Untere Sandstraße, 96049 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    notes: '€1.50/hour, €10/day max',
  },
  {
    id: 'parking-maxplatz',
    category: 'parking',
    name: 'Maxplatz Parking',
    name_de: 'Parkhaus Maxplatz',
    location: { lat: 49.8940, lng: 10.8820 },
    address: 'Maxplatz 1, 96047 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    notes: '€1.50/hour, €12/day max',
  },
  {
    id: 'parking-bahnhof',
    category: 'parking',
    name: 'Station Parking',
    name_de: 'Parkhaus Bahnhof',
    location: { lat: 49.8975, lng: 10.9020 },
    address: 'Bahnhofsplatz, 96047 Bamberg',
    openingHours: 'Open 24h',
    is24h: true,
    notes: '€1/hour, €8/day max',
  },

  // Tourist Information
  {
    id: 'info-zentral',
    category: 'information',
    name: 'Tourist Information Center',
    name_de: 'Tourist Information Bamberg',
    location: { lat: 49.8915, lng: 10.8858 },
    address: 'Geyerswörthstraße 5, 96047 Bamberg',
    openingHours: 'Mo-Sa 10:00-18:00, Su 10:00-16:00',
    phone: '+49 951 2976200',
    notes: 'Maps, tickets, guided tours',
  },
  {
    id: 'info-bahnhof',
    category: 'information',
    name: 'Station Info Point',
    name_de: 'Info-Punkt Bahnhof',
    location: { lat: 49.8965, lng: 10.9008 },
    address: 'Bahnhofsplatz 1, 96047 Bamberg',
    openingHours: 'Mo-Sa 09:00-19:00',
    notes: 'Maps and basic info',
  },
];

interface TouristEssentialsProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLocation?: (lat: number, lng: number) => void;
}

export function TouristEssentials({ isOpen, onClose, onSelectLocation }: TouristEssentialsProps) {
  const [selectedCategory, setSelectedCategory] = useState<NecessityCategory | 'all'>('all');

  // Filter necessities by category
  const filteredNecessities = selectedCategory === 'all' 
    ? bambergNecessities 
    : bambergNecessities.filter(n => n.category === selectedCategory);

  // Navigate to Google Maps
  const navigateToMaps = (necessity: Necessity) => {
    window.open(`https://www.google.com/maps?q=${necessity.location.lat},${necessity.location.lng}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:z-40"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[420px] bg-white dark:bg-card shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Tourist Essentials</h2>
                <p className="text-sm opacity-90">Emergency & practical services</p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Emergency Numbers */}
            <div className="bg-red-50 dark:bg-red-900/20 p-3 border-b border-red-100 dark:border-red-900/50">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <span className="font-semibold text-sm text-red-700 dark:text-red-300">Emergency Numbers</span>
              </div>
              <div className="flex gap-3">
                <a
                  href="tel:112"
                  className="flex items-center gap-2 px-3 py-1.5 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Ambulance/Fire: 112
                </a>
                <a
                  href="tel:110"
                  className="flex items-center gap-2 px-3 py-1.5 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Police: 110
                </a>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="p-3 border-b overflow-x-auto">
              <div className="flex gap-2 min-w-max">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-green-500 text-white'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  All
                </button>
                {Object.entries(necessityCategories)
                  .sort((a, b) => a[1].priority - b[1].priority)
                  .map(([key, cat]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedCategory(key as NecessityCategory)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
                        selectedCategory === key
                          ? 'text-white'
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                      style={{
                        backgroundColor: selectedCategory === key ? cat.color : undefined
                      }}
                    >
                      <span>{cat.icon}</span>
                      <span className="hidden sm:inline">{cat.label}</span>
                    </button>
                  ))}
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {filteredNecessities.map((necessity) => {
                const cat = necessityCategories[necessity.category];
                return (
                  <Card
                    key={necessity.id}
                    className="border-l-4 hover:shadow-md transition-shadow cursor-pointer"
                    style={{ borderLeftColor: cat.color }}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-start gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                          style={{ backgroundColor: `${cat.color}20` }}
                        >
                          {cat.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-sm">{necessity.name}</h3>
                            {necessity.is24h && (
                              <span className="text-[10px] px-1.5 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded">
                                24h
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">{necessity.address}</p>
                          
                          <div className="flex flex-wrap gap-2 mt-2">
                            {necessity.openingHours && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>{necessity.openingHours}</span>
                              </div>
                            )}
                            {necessity.phone && (
                              <a
                                href={`tel:${necessity.phone}`}
                                className="flex items-center gap-1 text-xs text-green-600 hover:underline"
                              >
                                <Phone className="h-3 w-3" />
                                <span>{necessity.phone}</span>
                              </a>
                            )}
                          </div>
                          
                          {necessity.notes && (
                            <p className="text-xs text-muted-foreground mt-1 italic">{necessity.notes}</p>
                          )}
                        </div>
                        
                        <Button
                          size="sm"
                          variant="outline"
                          className="shrink-0"
                          onClick={() => navigateToMaps(necessity)}
                        >
                          <Navigation className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Footer hint */}
            <div className="p-3 border-t bg-muted/30">
              <p className="text-xs text-muted-foreground text-center">
                Tap <Navigation className="h-3 w-3 inline mx-0.5" /> to navigate in Google Maps
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Floating button component to open essentials
export function EssentialsButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="fixed bottom-20 right-4 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30 flex items-center justify-center hover:shadow-xl hover:shadow-green-500/40 transition-shadow"
    >
      <LocateFixed  className="text-2xl"/>
    </motion.button>
  );
}
