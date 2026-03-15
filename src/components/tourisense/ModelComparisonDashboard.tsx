'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
} from 'recharts';
import { 
  Brain, 
  Clock, 
  Target, 
  TrendingUp,
  Cpu,
  Timer,
  Award,
  Info,
  CheckCircle2,
  ArrowUpDown
} from 'lucide-react';
import type { PredictionModel } from '@/types/tourisense';
import { modelComparisons } from '@/lib/data/mockData';

const modelDescriptions: Record<PredictionModel, { description: string; pros: string[]; cons: string[] }> = {
  ARIMA: {
    description: 'Classical time series model using autoregressive integrated moving average.',
    pros: ['Interpretable', 'Fast inference', 'Well-understood theory'],
    cons: ['Limited non-linear capture', 'Manual parameter tuning', 'No external features'],
  },
  Prophet: {
    description: 'Facebook\'s forecasting tool designed for business time series with seasonality.',
    pros: ['Handles seasonality well', 'Robust to outliers', 'Automatic tuning'],
    cons: ['Slower inference', 'Less accurate for short horizons', 'Resource intensive'],
  },
  RandomForest: {
    description: 'Ensemble learning method using multiple decision trees.',
    pros: ['Handles non-linearity', 'Feature importance', 'Robust'],
    cons: ['Memory intensive', 'Less accurate for extrapolation', 'Many hyperparameters'],
  },
  XGBoost: {
    description: 'Gradient boosting framework optimized for speed and performance.',
    pros: ['High accuracy', 'Fast training', 'Built-in regularization'],
    cons: ['Risk of overfitting', 'Many parameters', 'Less interpretable'],
  },
  LSTM: {
    description: 'Long Short-Term Memory neural network for sequence prediction.',
    pros: ['Captures long-term dependencies', 'Handles variable-length sequences', 'Good for complex patterns'],
    cons: ['Long training time', 'Requires much data', 'Black box model'],
  },
  TCN: {
    description: 'Temporal Convolutional Network using dilated convolutions.',
    pros: ['Parallel training', 'Flexible receptive field', 'Stable gradients'],
    cons: ['Memory intensive', 'Requires architecture tuning', 'Newer approach'],
  },
  Transformer: {
    description: 'Attention-based architecture originally from NLP, adapted for time series.',
    pros: ['Best accuracy', 'Captures global dependencies', 'Parallel processing'],
    cons: ['Longest training', 'Computationally expensive', 'Complex architecture'],
  },
};

const modelColors: Record<PredictionModel, string> = {
  ARIMA: '#8884d8',
  Prophet: '#82ca9d',
  RandomForest: '#ffc658',
  XGBoost: '#ff7300',
  LSTM: '#0088fe',
  TCN: '#00C49F',
  Transformer: '#9b59b6',
};

export function ModelComparisonDashboard() {
  const [sortBy, setSortBy] = useState<'r2' | 'mae' | 'rmse'>('r2');
  const [selectedModel, setSelectedModel] = useState<PredictionModel>('Transformer');

  const sortedComparisons = [...modelComparisons].sort((a, b) => {
    if (sortBy === 'r2') return b.r2 - a.r2;
    if (sortBy === 'mae') return a.mae - b.mae;
    return a.rmse - b.rmse;
  });

  const barChartData = modelComparisons.map(m => ({
    name: m.model,
    MAE: m.mae,
    RMSE: m.rmse,
    R2: m.r2 * 100,
  }));

  const radarData = ['MAE', 'RMSE', 'MAPE', 'Inference', 'Training'].map(metric => {
    const data: Record<string, string | number> = { metric };
    modelComparisons.forEach(m => {
      let value: number;
      switch (metric) {
        case 'MAE':
          value = 100 - (m.mae / 30) * 100;
          break;
        case 'RMSE':
          value = 100 - (m.rmse / 40) * 100;
          break;
        case 'MAPE':
          value = 100 - m.mape;
          break;
        case 'Inference':
          value = 100 - (m.inferenceTime / 50) * 100;
          break;
        case 'Training':
          value = 100 - (m.trainingTime / 3000) * 100;
          break;
        default:
          value = 0;
      }
      data[m.model] = Math.max(0, Math.min(100, value));
    });
    return data;
  });

  const trainingTimeData = modelComparisons.map(m => ({
    name: m.model,
    training: m.trainingTime,
    inference: m.inferenceTime,
  }));

  const selectedModelData = modelComparisons.find(m => m.model === selectedModel)!;
  const selectedModelInfo = modelDescriptions[selectedModel];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Model Performance Comparison</h2>
          <p className="text-muted-foreground">
            Systematic evaluation of 7 prediction models for POI-level crowd forecasting
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <Button
            variant={sortBy === 'r2' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('r2')}
            className="gap-1"
          >
            R² Score
            {sortBy === 'r2' && <ArrowUpDown className="h-3 w-3" />}
          </Button>
          <Button
            variant={sortBy === 'mae' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('mae')}
            className="gap-1"
          >
            MAE
            {sortBy === 'mae' && <ArrowUpDown className="h-3 w-3" />}
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                <Award className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Best Model</p>
                <p className="font-bold">Transformer</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900">
                <Target className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Best R² Score</p>
                <p className="font-bold">94.1%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                <Timer className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fastest Inference</p>
                <p className="font-bold">5ms (XGBoost)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900">
                <Brain className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Models Evaluated</p>
                <p className="font-bold">7 Models</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Charts */}
      <Tabs defaultValue="comparison" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="comparison">Accuracy Comparison</TabsTrigger>
          <TabsTrigger value="radar">Radar Analysis</TabsTrigger>
          <TabsTrigger value="timing">Training & Inference</TabsTrigger>
          <TabsTrigger value="details">Model Details</TabsTrigger>
        </TabsList>

        <TabsContent value="comparison">
          <Card>
            <CardHeader>
              <CardTitle>Error Metrics Comparison</CardTitle>
              <CardDescription>
                Lower MAE and RMSE indicate better prediction accuracy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={barChartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis type="number" className="text-xs" />
                  <YAxis dataKey="name" type="category" width={100} className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--background))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="MAE" fill="#8884d8" name="MAE (visitors)" />
                  <Bar dataKey="RMSE" fill="#82ca9d" name="RMSE (visitors)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="radar">
          <Card>
            <CardHeader>
              <CardTitle>Multi-Dimensional Performance</CardTitle>
              <CardDescription>
                Radar chart showing normalized performance across all metrics (higher is better)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" className="text-xs" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  {modelComparisons.slice(0, 4).map(m => (
                    <Radar
                      key={m.model}
                      name={m.model}
                      dataKey={m.model}
                      stroke={modelColors[m.model]}
                      fill={modelColors[m.model]}
                      fillOpacity={0.1}
                    />
                  ))}
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timing">
          <Card>
            <CardHeader>
              <CardTitle>Computational Efficiency</CardTitle>
              <CardDescription>
                Training time (seconds) vs Inference time (milliseconds)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={trainingTimeData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis yAxisId="left" orientation="left" stroke="#8884d8" className="text-xs" />
                  <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--background))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar 
                    yAxisId="left" 
                    dataKey="training" 
                    fill="#8884d8" 
                    name="Training Time (s)" 
                  />
                  <Bar 
                    yAxisId="right" 
                    dataKey="inference" 
                    fill="#82ca9d" 
                    name="Inference Time (ms)" 
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="details">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Model Selector */}
            <Card>
              <CardHeader>
                <CardTitle>Select Model</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {sortedComparisons.map((m, index) => (
                    <motion.button
                      key={m.model}
                      onClick={() => setSelectedModel(m.model)}
                      className={`w-full p-3 rounded-lg border text-left transition-all ${
                        selectedModel === m.model 
                          ? 'bg-primary/10 border-primary' 
                          : 'hover:bg-muted'
                      }`}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: modelColors[m.model] }}
                          />
                          <span className="font-medium">{m.model}</span>
                          {index === 0 && (
                            <Badge variant="secondary" className="text-xs">Best</Badge>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{(m.r2 * 100).toFixed(1)}% R²</p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Model Details */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: modelColors[selectedModel] + '20' }}
                  >
                    <Brain className="h-5 w-5" style={{ color: modelColors[selectedModel] }} />
                  </div>
                  <div>
                    <CardTitle>{selectedModel}</CardTitle>
                    <CardDescription>{selectedModelInfo.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground">R² Score</p>
                    <p className="text-xl font-bold">{(selectedModelData.r2 * 100).toFixed(1)}%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground">MAE</p>
                    <p className="text-xl font-bold">{selectedModelData.mae}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground">RMSE</p>
                    <p className="text-xl font-bold">{selectedModelData.rmse}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground">MAPE</p>
                    <p className="text-xl font-bold">{selectedModelData.mape}%</p>
                  </div>
                </div>

                {/* Pros */}
                <div>
                  <p className="text-sm font-medium mb-2 flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Strengths
                  </p>
                  <ul className="space-y-1">
                    {selectedModelInfo.pros.map((pro, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cons */}
                <div>
                  <p className="text-sm font-medium mb-2 flex items-center gap-1">
                    <Info className="h-4 w-4 text-orange-500" />
                    Limitations
                  </p>
                  <ul className="space-y-1">
                    {selectedModelInfo.cons.map((con, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Research Contribution */}
      <Card className="border-l-4 border-l-blue-500">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Research Contribution</h3>
              <p className="text-sm text-muted-foreground mb-3">
                This systematic multi-model comparison addresses a gap in the literature where 
                POI-level crowd prediction models are often evaluated in isolation. Our findings 
                demonstrate that Transformer-based architectures achieve superior accuracy (R² = 94.1%) 
                while XGBoost offers the best trade-off between accuracy and computational efficiency 
                for real-time applications.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Multi-model comparison</Badge>
                <Badge variant="secondary">POI-level forecasting</Badge>
                <Badge variant="secondary">Contextual integration</Badge>
                <Badge variant="secondary">Real-time feasibility</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
