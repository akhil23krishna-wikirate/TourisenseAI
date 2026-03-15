// TouriSense.AI Type Definitions
// Master's Thesis - University of Bamberg, Mobi Chair

import { ReactNode } from "react";

export type CrowdLevel = 'low' | 'moderate' | 'high' | 'very_high' | 'extreme';

export type PredictionModel = 
  | 'ARIMA'
  | 'Prophet'
  | 'RandomForest'
  | 'XGBoost'
  | 'LSTM'
  | 'TCN'
  | 'Transformer';

export type UserType = 'tourist' | 'planner';

export interface GeoLocation {
  lat: number;
  lng: number;
}

export interface PointOfInterest {
  duration: ReactNode;
  rating: ReactNode;
  id: string;
  name: string;
  name_de: string;
  category: POICategory;
  location: GeoLocation;
  description: string;
  description_de: string;
  imageUrl: string;
  currentCrowd: CrowdMetrics;
  predictions: CrowdPrediction[];
  openingHours: string;
  avgVisitDuration: number; // minutes
}

export type POICategory = 
  | 'historical'
  | 'museum'
  | 'park'
  | 'shopping'
  | 'restaurant'
  | 'transport'
  | 'entertainment';

export interface CrowdMetrics {
  level: CrowdLevel;
  count: number;
  capacity: number;
  percentage: number;
  trend: 'increasing' | 'stable' | 'decreasing';
  lastUpdated: Date;
}

export interface CrowdPrediction {
  model: PredictionModel;
  timestamp: Date;
  predictedLevel: CrowdLevel;
  predictedCount: number;
  confidence: number; // 0-100
  confidenceInterval: {
    lower: number;
    upper: number;
  };
}

export interface ContextualFactors {
  weather: WeatherData;
  isHoliday: boolean;
  holidayName?: string;
  events: EventData[];
  dayOfWeek: number;
  isWeekend: boolean;
  season: 'spring' | 'summer' | 'autumn' | 'winter';
}
export type ActivityCategory =
  | "attractions"
  | "restaurants"
  | "cafes"
  | "hotels";

export interface WeatherData {
  temperature: number; // Celsius
  humidity: number; // percentage
  precipitation: number; // mm
  windSpeed: number; // km/h
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';
  icon: string;
}

export interface EventData {
  id: string;
  name: string;
  location: string;
  startTime: Date;
  endTime: Date;
  expectedAttendance: number;
  type: 'concert' | 'festival' | 'sports' | 'conference' | 'cultural';
}

export interface BusRoute {
  id: string;
  name: string;
  stops: BusStop[];
  frequency: number; // minutes
  nextArrival: Date;
  crowdingLevel: CrowdLevel;
}

export interface BusStop {
  id: string;
  name: string;
  location: GeoLocation;
  poiIds: string[]; // nearby POIs
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  relatedPOIs?: string[];
  suggestions?: string[];
}

export interface ModelComparison {
  model: PredictionModel;
  mae: number;
  rmse: number;
  mape: number;
  r2: number;
  inferenceTime: number; // ms
  trainingTime: number; // seconds
}

export interface DashboardFilters {
  date: Date;
  timeSlot: number; // hour of day 0-23
  selectedPOI: string | null;
  selectedModels: PredictionModel[];
  userType: UserType;
}

export interface TimeSeriesDataPoint {
  timestamp: Date;
  actual?: number;
  predicted: Record<PredictionModel, number>;
}

// Color mappings for crowd levels
export const crowdLevelColors: Record<CrowdLevel, { bg: string; text: string; hex: string }> = {
  low: { bg: 'bg-green-100', text: 'text-green-700', hex: '#22c55e' },
  moderate: { bg: 'bg-yellow-100', text: 'text-yellow-700', hex: '#eab308' },
  high: { bg: 'bg-orange-100', text: 'text-orange-700', hex: '#f97316' },
  very_high: { bg: 'bg-red-100', text: 'text-red-700', hex: '#ef4444' },
  extreme: { bg: 'bg-purple-100', text: 'text-purple-700', hex: '#a855f7' },
};

export const categoryIcons: Record<POICategory, string> = {
  historical: '🏛️',
  museum: '🖼️',
  park: '🌳',
  shopping: '🛍️',
  restaurant: '🍽️',
  transport: '🚌',
  entertainment: '🎭',
};
