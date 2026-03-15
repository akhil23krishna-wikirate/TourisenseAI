// TouriSense.AI Mock Data
// Based on Bamberg, Germany - UNESCO World Heritage Site
import type { 
  PointOfInterest, 
  ContextualFactors, 
  BusRoute, 
  ModelComparison,
  PredictionModel,
  TimeSeriesDataPoint,
  ChatMessage
} from '@/types/tourisense';

// Bamberg POIs with realistic data
export const bambergPOIs: PointOfInterest[] = [
  {
    id: 'bamberg-cathedral',
    name: 'Bamberg Cathedral (Bamberger Dom)',
    name_de: 'Bamberger Dom',
    category: 'historical',
    location: { lat: 49.8908, lng: 10.8847 },
    description: 'A stunning late Romanesque cathedral founded in 1004, featuring the famous Bamberg Horseman statue and the tomb of Emperor Henry II.',
    description_de: 'Ein spätromanischer Dom, gegründet 1004, mit dem berühmten Bamberger Reiter und dem Grab Kaiser Heinrichs II.',
    imageUrl: '/poi/cathedral.jpg',
    currentCrowd: {
      level: 'high',
      count: 287,
      capacity: 500,
      percentage: 57,
      trend: 'increasing',
      lastUpdated: new Date(),
    },
    predictions: [],
    openingHours: '08:00 - 18:00',
    avgVisitDuration: 45,
  },
  {
    id: 'alte-rathaus',
    name: 'Old Town Hall (Altes Rathaus)',
    name_de: 'Altes Rathaus',
    category: 'historical',
    location: { lat: 49.8920, lng: 10.8855 },
    description: 'The iconic half-timbered town hall built on an island in the Regnitz River, featuring stunning frescoes and the Ludwig Collection.',
    description_de: 'Das ikonische Fachwerk-Rathaus auf einer Insel in der Regnitz, mit beeindruckenden Fresken und der Ludwig-Sammlung.',
    imageUrl: '/poi/rathaus.jpg',
    currentCrowd: {
      level: 'very_high',
      count: 412,
      capacity: 450,
      percentage: 92,
      trend: 'stable',
      lastUpdated: new Date(),
    },
    predictions: [],
    openingHours: '10:00 - 16:30',
    avgVisitDuration: 30,
  },
  {
    id: 'little-venice',
    name: 'Little Venice (Klein-Venedig)',
    name_de: 'Klein-Venedig',
    category: 'historical',
    location: { lat: 49.8945, lng: 10.8890 },
    description: 'A picturesque fishermen\'s quarter with colorful half-timbered houses lining the Regnitz River, reminiscent of Venice.',
    description_de: 'Ein malerisches Fischerviertel mit bunten Fachwerkhäusern entlang der Regnitz, erinnert an Venedig.',
    imageUrl: '/poi/venice.jpg',
    currentCrowd: {
      level: 'moderate',
      count: 156,
      capacity: 300,
      percentage: 52,
      trend: 'increasing',
      lastUpdated: new Date(),
    },
    predictions: [],
    openingHours: 'Open 24h',
    avgVisitDuration: 25,
  },
  {
    id: 'new-residence',
    name: 'New Residence (Neue Residenz)',
    name_de: 'Neue Residenz',
    category: 'museum',
    location: { lat: 49.8900, lng: 10.8835 },
    description: 'Former prince-bishop\'s palace housing the State Gallery and Bamberg State Library, with magnificent Rose Garden.',
    description_de: 'Ehemalige fürstbischöfliche Residenz mit Staatsgalerie und Staatsbibliothek, mit prächtigem Rosengarten.',
    imageUrl: '/poi/residence.jpg',
    currentCrowd: {
      level: 'low',
      count: 67,
      capacity: 250,
      percentage: 27,
      trend: 'stable',
      lastUpdated: new Date(),
    },
    predictions: [],
    openingHours: '09:00 - 17:00',
    avgVisitDuration: 60,
  },
  {
    id: 'smoke-beer-brewery',
    name: 'Schlenkerla Smoke Beer Brewery',
    name_de: 'Schlenkerla Rauchbierbrauerei',
    category: 'restaurant',
    location: { lat: 49.8915, lng: 10.8860 },
    description: 'Historic brewery tavern serving the famous Bamberg smoked beer (Rauchbier) since 1405, a must-visit for beer enthusiasts.',
    description_de: 'Historische Brauereigaststätte mit berühmtem Bamberger Rauchbier seit 1405, ein Muss für Bierliebhaber.',
    imageUrl: '/poi/brewery.jpg',
    currentCrowd: {
      level: 'high',
      count: 189,
      capacity: 200,
      percentage: 95,
      trend: 'increasing',
      lastUpdated: new Date(),
    },
    predictions: [],
    openingHours: '09:30 - 23:00',
    avgVisitDuration: 90,
  },
  {
    id: 'michaelsberg',
    name: 'Michaelsberg Abbey',
    name_de: 'Kloster Michaelsberg',
    category: 'historical',
    location: { lat: 49.8925, lng: 10.8810 },
    description: 'Benedictine monastery founded in 1015, offering panoramic views of Bamberg and housing the Fränkisches Brauereimuseum.',
    description_de: 'Benediktinerkloster gegründet 1015, mit Panoramablick auf Bamberg und Fränkisches Brauereimuseum.',
    imageUrl: '/poi/michaelsberg.jpg',
    currentCrowd: {
      level: 'low',
      count: 45,
      capacity: 150,
      percentage: 30,
      trend: 'decreasing',
      lastUpdated: new Date(),
    },
    predictions: [],
    openingHours: '10:00 - 17:00',
    avgVisitDuration: 50,
  },
  {
    id: 'bamberg-garden',
    name: 'Hain Park',
    name_de: 'Hainpark',
    category: 'park',
    location: { lat: 49.8870, lng: 10.8920 },
    description: 'Beautiful riverside park perfect for leisurely walks, featuring ancient trees and scenic pathways along the Regnitz.',
    description_de: 'Wunderschöner Park am Fluss ideal für Spaziergänge, mit alten Bäumen und malerischen Wegen an der Regnitz.',
    imageUrl: '/poi/park.jpg',
    currentCrowd: {
      level: 'moderate',
      count: 234,
      capacity: 500,
      percentage: 47,
      trend: 'increasing',
      lastUpdated: new Date(),
    },
    predictions: [],
    openingHours: 'Open 24h',
    avgVisitDuration: 60,
  },
  {
    id: 'zob-bamberg',
    name: 'Bamberg Central Station (ZOB)',
    name_de: 'Zentraler Omnibusbahnhof',
    category: 'transport',
    location: { lat: 49.8970, lng: 10.9005 },
    description: 'Central bus station connecting Bamberg to regional and national destinations, with modern facilities.',
    description_de: 'Zentraler Busbahnhof mit Verbindungen zu regionalen und nationalen Zielen, mit modernen Einrichtungen.',
    imageUrl: '/poi/station.jpg',
    currentCrowd: {
      level: 'high',
      count: 378,
      capacity: 400,
      percentage: 95,
      trend: 'stable',
      lastUpdated: new Date(),
    },
    predictions: [],
    openingHours: 'Open 24h',
    avgVisitDuration: 15,
  },
];

// Generate predictions for each POI
export function generatePredictions(poiId: string, models: PredictionModel[]) {
  const poi = bambergPOIs.find(p => p.id === poiId);
  if (!poi) return [];

  const baseCount = poi.currentCrowd.count;
  const predictions = [];
  
  const now = new Date();
  for (let i = 0; i < 24; i++) {
    const hour = (now.getHours() + i) % 24;
    const isPeakHour = hour >= 10 && hour <= 16;
    const isEvening = hour >= 18 && hour <= 21;
    
    models.forEach(model => {
      // Different models have different accuracy and characteristics
      let multiplier = isPeakHour ? 1.3 : isEvening ? 0.8 : 0.6;
      
      // Add model-specific variations
      const modelVariation: Record<PredictionModel, number> = {
        ARIMA: 0.95 + Math.random() * 0.1,
        Prophet: 0.97 + Math.random() * 0.06,
        RandomForest: 0.92 + Math.random() * 0.16,
        XGBoost: 0.94 + Math.random() * 0.12,
        LSTM: 0.96 + Math.random() * 0.08,
        TCN: 0.93 + Math.random() * 0.14,
        Transformer: 0.98 + Math.random() * 0.04,
      };
      
      multiplier *= modelVariation[model];
      
      const predicted = Math.round(baseCount * multiplier);
      const confidence = 85 + Math.random() * 10;
      
      predictions.push({
        model,
        timestamp: new Date(now.getTime() + i * 60 * 60 * 1000),
        predictedLevel: getLevelFromCount(predicted, poi.currentCrowd.capacity),
        predictedCount: predicted,
        confidence: Math.round(confidence),
        confidenceInterval: {
          lower: Math.round(predicted * 0.85),
          upper: Math.round(predicted * 1.15),
        },
      });
    });
  }
  
  return predictions;
}

function getLevelFromCount(count: number, capacity: number): 'low' | 'moderate' | 'high' | 'very_high' | 'extreme' {
  const ratio = count / capacity;
  if (ratio < 0.3) return 'low';
  if (ratio < 0.5) return 'moderate';
  if (ratio < 0.7) return 'high';
  if (ratio < 0.9) return 'very_high';
  return 'extreme';
}

// Current contextual factors
export const currentContext: ContextualFactors = {
  weather: {
    temperature: 18,
    humidity: 65,
    precipitation: 0,
    windSpeed: 12,
    condition: 'sunny',
    icon: '☀️',
  },
  isHoliday: false,
  events: [
    {
      id: 'bamberg-fest-2024',
      name: 'Bamberg Sandkerwa Festival',
      location: 'Sandgebiet',
      startTime: new Date(new Date().setHours(14, 0, 0, 0)),
      endTime: new Date(new Date().setHours(23, 0, 0, 0)),
      expectedAttendance: 5000,
      type: 'festival',
    },
  ],
  dayOfWeek: new Date().getDay(),
  isWeekend: [0, 6].includes(new Date().getDay()),
  season: 'summer',
};

// Bus routes data
export const busRoutes: BusRoute[] = [
  {
    id: 'line-901',
    name: 'Line 901 - City Center',
    stops: [
      { id: 'zob', name: 'ZOB Bamberg', location: { lat: 49.8970, lng: 10.9005 }, poiIds: ['zob-bamberg'] },
      { id: 'domplatz', name: 'Domplatz', location: { lat: 49.8908, lng: 10.8847 }, poiIds: ['bamberg-cathedral', 'new-residence'] },
      { id: 'rathaus', name: 'Rathaus', location: { lat: 49.8920, lng: 10.8855 }, poiIds: ['alte-rathaus'] },
    ],
    frequency: 10,
    nextArrival: new Date(Date.now() + 3 * 60000),
    crowdingLevel: 'moderate',
  },
  {
    id: 'line-902',
    name: 'Line 902 - Michaelsberg',
    stops: [
      { id: 'zob', name: 'ZOB Bamberg', location: { lat: 49.8970, lng: 10.9005 }, poiIds: ['zob-bamberg'] },
      { id: 'michaelsberg', name: 'Michaelsberg', location: { lat: 49.8925, lng: 10.8810 }, poiIds: ['michaelsberg'] },
    ],
    frequency: 15,
    nextArrival: new Date(Date.now() + 7 * 60000),
    crowdingLevel: 'low',
  },
  {
    id: 'line-910',
    name: 'Line 910 - Hainpark',
    stops: [
      { id: 'zob', name: 'ZOB Bamberg', location: { lat: 49.8970, lng: 10.9005 }, poiIds: ['zob-bamberg'] },
      { id: 'hain', name: 'Hainstraße', location: { lat: 49.8870, lng: 10.8920 }, poiIds: ['bamberg-garden'] },
    ],
    frequency: 12,
    nextArrival: new Date(Date.now() + 5 * 60000),
    crowdingLevel: 'high',
  },
];

// Model comparison metrics
export const modelComparisons: ModelComparison[] = [
  { model: 'ARIMA', mae: 23.4, rmse: 31.2, mape: 12.3, r2: 0.847, inferenceTime: 12, trainingTime: 45 },
  { model: 'Prophet', mae: 19.8, rmse: 27.5, mape: 10.1, r2: 0.882, inferenceTime: 45, trainingTime: 120 },
  { model: 'RandomForest', mae: 17.2, rmse: 24.8, mape: 8.9, r2: 0.905, inferenceTime: 8, trainingTime: 180 },
  { model: 'XGBoost', mae: 15.6, rmse: 22.3, mape: 7.8, r2: 0.921, inferenceTime: 5, trainingTime: 210 },
  { model: 'LSTM', mae: 14.8, rmse: 20.9, mape: 7.2, r2: 0.932, inferenceTime: 25, trainingTime: 1800 },
  { model: 'TCN', mae: 15.2, rmse: 21.4, mape: 7.5, r2: 0.928, inferenceTime: 18, trainingTime: 1500 },
  { model: 'Transformer', mae: 13.9, rmse: 19.6, mape: 6.8, r2: 0.941, inferenceTime: 35, trainingTime: 2400 },
];

// Generate time series data for charts
export function generateTimeSeriesData(hours: number = 24): TimeSeriesDataPoint[] {
  const data: TimeSeriesDataPoint[] = [];
  const now = new Date();
  
  for (let i = 0; i < hours; i++) {
    const timestamp = new Date(now.getTime() - (hours - i) * 60 * 60 * 1000);
    const hour = timestamp.getHours();
    const isPeak = hour >= 10 && hour <= 16;
    
    const baseCount = isPeak ? 250 : 150;
    const actual = i < hours - 6 ? baseCount + Math.round((Math.random() - 0.5) * 50) : undefined;
    
    data.push({
      timestamp,
      actual,
      predicted: {
        ARIMA: baseCount + Math.round((Math.random() - 0.5) * 40),
        Prophet: baseCount + Math.round((Math.random() - 0.5) * 30),
        RandomForest: baseCount + Math.round((Math.random() - 0.5) * 35),
        XGBoost: baseCount + Math.round((Math.random() - 0.5) * 25),
        LSTM: baseCount + Math.round((Math.random() - 0.5) * 20),
        TCN: baseCount + Math.round((Math.random() - 0.5) * 22),
        Transformer: baseCount + Math.round((Math.random() - 0.5) * 18),
      },
    });
  }
  
  return data;
}

// Sample chat messages
export const sampleChatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    role: 'assistant',
    content: 'Welcome to TouriSense.AI! I can help you navigate Bamberg\'s attractions with real-time crowd predictions. What would you like to know?',
    timestamp: new Date(Date.now() - 5 * 60000),
    suggestions: ['Show me least crowded POIs', 'What\'s the best time to visit the Cathedral?', 'Plan a 3-hour tour'],
  },
  {
    id: 'msg-2',
    role: 'user',
    content: 'Show me the least crowded attractions right now',
    timestamp: new Date(Date.now() - 4 * 60000),
  },
  {
    id: 'msg-3',
    role: 'assistant',
    content: 'Based on current data, here are the least crowded attractions:\n\n1. **Michaelsberg Abbey** - Only 30% capacity (45 visitors)\n2. **New Residence** - 27% capacity (67 visitors)\n3. **Little Venice** - 52% capacity (156 visitors)\n\nWould you like directions to any of these?',
    timestamp: new Date(Date.now() - 3 * 60000),
    relatedPOIs: ['michaelsberg', 'new-residence', 'little-venice'],
  },
];

// Hourly patterns for heatmap
export const hourlyPatterns = {
  weekday: [15, 12, 8, 5, 3, 4, 8, 18, 32, 45, 58, 72, 85, 88, 82, 75, 68, 72, 78, 65, 48, 35, 28, 20],
  weekend: [12, 8, 5, 3, 2, 3, 5, 12, 25, 42, 65, 82, 95, 98, 92, 88, 85, 82, 78, 62, 45, 32, 22, 15],
};

// Weather impact factors
export const weatherImpactFactors = {
  sunny: { multiplier: 1.2, description: 'High outdoor activity expected' },
  cloudy: { multiplier: 1.0, description: 'Normal visitor patterns' },
  rainy: { multiplier: 0.7, description: 'Reduced outdoor visits, higher indoor POI traffic' },
  snowy: { multiplier: 0.5, description: 'Significantly reduced mobility' },
  stormy: { multiplier: 0.3, description: 'Minimal outdoor activity' },
};
