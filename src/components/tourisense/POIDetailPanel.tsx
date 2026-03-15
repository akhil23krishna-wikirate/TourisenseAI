'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Clock,
  Users,
  Cloud,
  Calendar,
  Sparkles,
  ArrowRight,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import type { PointOfInterest, PredictionModel, CrowdLevel, UserType } from '@/types/tourisense';
import { generatePredictions, generateTimeSeriesData, currentContext } from '@/lib/data/mockData';
import { crowdLevelColors } from '@/types/tourisense';

interface POIDetailPanelProps {
  poi: PointOfInterest | null;
  userType: UserType;
}

const models: PredictionModel[] = ['ARIMA', 'Prophet', 'RandomForest', 'XGBoost', 'LSTM', 'TCN', 'Transformer'];

const modelColors: Record<PredictionModel, string> = {
  ARIMA: '#8884d8',
  Prophet: '#82ca9d',
  RandomForest: '#ffc658',
  XGBoost: '#ff7300',
  LSTM: '#0088fe',
  TCN: '#00C49F',
  Transformer: '#9b59b6',
};

export function POIDetailPanel({ poi, userType }: POIDetailPanelProps) {
  const [selectedModels, setSelectedModels] = useState<PredictionModel[]>(['Transformer', 'LSTM', 'XGBoost']);
  const [timeRange, setTimeRange] = useState<'6h' | '12h' | '24h'>('12h');
  const [selectedModel, setSelectedModel] = useState<PredictionModel>('Transformer');

  const predictions = useMemo(() => {
    if (!poi) return [];
    return generatePredictions(poi.id, models);
  }, [poi]);

  const timeSeriesData = useMemo(() => {
    const hours = timeRange === '6h' ? 6 : timeRange === '12h' ? 12 : 24;
    return generateTimeSeriesData(hours);
  }, [timeRange]);

  if (!poi) {
    return (
      <Card className="h-full flex items-center justify-center min-h-[500px]">
        <CardContent className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
            <TrendingUp className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <h3 className="font-semibold">No POI Selected</h3>
            <p className="text-sm text-muted-foreground">
              Select a point of interest from the map or list to view predictions
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const chartData = timeSeriesData.map((point) => ({
    time: point.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    actual: point.actual,
    ...Object.fromEntries(
      selectedModels.map(model => [model, point.predicted[model]])
    ),
  }));

  const currentPredictions = predictions.filter(p => 
    p.timestamp.getTime() <= Date.now() + 6 * 60 * 60 * 1000
  );

  const getRecommendation = () => {
    const currentLevel = poi.currentCrowd.level;
    const trend = poi.currentCrowd.trend;
    
    if (userType === 'tourist') {
      if (currentLevel === 'low' || currentLevel === 'moderate') {
        return {
          type: 'good',
          message: 'Great time to visit! Low crowd levels expected for the next 2 hours.',
        };
      } else if (currentLevel === 'high' && trend === 'decreasing') {
        return {
          type: 'warning',
          message: 'Consider waiting 1-2 hours. Crowd levels are decreasing.',
        };
      } else {
        return {
          type: 'alert',
          message: 'High congestion expected. Consider visiting later or choosing an alternative POI.',
        };
      }
    } else {
      if (currentLevel === 'very_high' || currentLevel === 'extreme') {
        return {
          type: 'alert',
          message: 'Immediate resource allocation recommended. High capacity utilization.',
        };
      } else if (currentLevel === 'high' && trend === 'increasing') {
        return {
          type: 'warning',
          message: 'Monitor closely. Prepare for capacity increase in 1-2 hours.',
        };
      } else {
        return {
          type: 'good',
          message: 'Normal operations. No immediate action required.',
        };
      }
    }
  };

  const recommendation = getRecommendation();

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📍</span>
                {poi.name}
              </CardTitle>
              <CardDescription className="flex items-center gap-2 mt-1">
                <span>{poi.name_de}</span>
                <Badge variant="outline" className="capitalize">{poi.category}</Badge>
              </CardDescription>
            </div>
            <Badge 
              className={`${crowdLevelColors[poi.currentCrowd.level].bg} ${crowdLevelColors[poi.currentCrowd.level].text}`}
            >
              {poi.currentCrowd.level.replace('_', ' ')}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 rounded-lg bg-muted">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Users className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{poi.currentCrowd.count}</p>
              <p className="text-xs text-muted-foreground">Current Visitors</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted">
              <div className="flex items-center justify-center gap-1 mb-1">
                {poi.currentCrowd.trend === 'increasing' ? (
                  <TrendingUp className="h-4 w-4 text-red-500" />
                ) : poi.currentCrowd.trend === 'decreasing' ? (
                  <TrendingDown className="h-4 w-4 text-green-500" />
                ) : (
                  <Minus className="h-4 w-4 text-yellow-500" />
                )}
              </div>
              <p className="text-2xl font-bold capitalize">{poi.currentCrowd.trend}</p>
              <p className="text-xs text-muted-foreground">Trend</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{poi.avgVisitDuration}m</p>
              <p className="text-xs text-muted-foreground">Avg. Visit</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendation Card */}
      <Card className={`border-l-4 ${
        recommendation.type === 'good' ? 'border-l-green-500' :
        recommendation.type === 'warning' ? 'border-l-yellow-500' :
        'border-l-red-500'
      }`}>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            {recommendation.type === 'good' ? (
              <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
            ) : recommendation.type === 'warning' ? (
              <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
            )}
            <div>
              <p className="font-medium">
                {userType === 'tourist' ? 'Visitor Recommendation' : 'Planning Alert'}
              </p>
              <p className="text-sm text-muted-foreground">{recommendation.message}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contextual Factors */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            Contextual Factors
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-2">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-muted">
              <Cloud className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-xs text-muted-foreground">Weather</p>
                <p className="text-sm font-medium">{currentContext.weather.temperature}°C</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-muted">
              <Calendar className="h-4 w-4 text-orange-500" />
              <div>
                <p className="text-xs text-muted-foreground">Day</p>
                <p className="text-sm font-medium">{currentContext.isWeekend ? 'Weekend' : 'Weekday'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-muted">
              <Users className="h-4 w-4 text-purple-500" />
              <div>
                <p className="text-xs text-muted-foreground">Events</p>
                <p className="text-sm font-medium">{currentContext.events.length}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-muted">
              <Sparkles className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-xs text-muted-foreground">Season</p>
                <p className="text-sm font-medium capitalize">{currentContext.season}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prediction Chart */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-sm">Crowd Predictions</CardTitle>
              <CardDescription>Next {timeRange} forecast</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select value={timeRange} onValueChange={(v: any) => setTimeRange(v)}>
                <SelectTrigger className="w-20 h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6h">6h</SelectItem>
                  <SelectItem value="12h">12h</SelectItem>
                  <SelectItem value="24h">24h</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="line">
            <TabsList className="mb-4">
              <TabsTrigger value="line">Line</TabsTrigger>
              <TabsTrigger value="area">Area</TabsTrigger>
            </TabsList>
            
            <TabsContent value="line">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="time" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--background))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  {chartData[0]?.actual !== undefined && (
                    <Line 
                      type="monotone" 
                      dataKey="actual" 
                      stroke="#666" 
                      strokeWidth={2}
                      dot={false}
                      name="Actual"
                    />
                  )}
                  {selectedModels.map(model => (
                    <Line 
                      key={model}
                      type="monotone" 
                      dataKey={model} 
                      stroke={modelColors[model]} 
                      strokeWidth={2}
                      dot={false}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </TabsContent>
            
            <TabsContent value="area">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="time" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--background))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  {selectedModels.map((model, index) => (
                    <Area 
                      key={model}
                      type="monotone" 
                      dataKey={model} 
                      stroke={modelColors[model]} 
                      fill={modelColors[model]}
                      fillOpacity={0.1}
                    />
                  ))}
                </AreaChart>
              </ResponsiveContainer>
            </TabsContent>
          </Tabs>
          
          {/* Model Selection */}
          <div className="flex flex-wrap gap-2 mt-4">
            {models.map(model => (
              <Badge
                key={model}
                variant={selectedModels.includes(model) ? 'default' : 'outline'}
                className="cursor-pointer"
                style={{
                  backgroundColor: selectedModels.includes(model) ? modelColors[model] : undefined,
                  borderColor: modelColors[model],
                }}
                onClick={() => {
                  setSelectedModels(prev => 
                    prev.includes(model) 
                      ? prev.filter(m => m !== model)
                      : [...prev, model]
                  );
                }}
              >
                {model}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
