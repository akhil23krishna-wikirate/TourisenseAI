'use client';

import { motion } from 'framer-motion';
import { 
  Brain, 
  MapPin, 
  TrendingUp, 
  Users, 
  Cloud, 
  Calendar,
  MessageSquare,
  BarChart3,
  ChevronDown
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  onExplore: () => void;
}

const features = [
  { icon: Brain, label: 'AI-Powered Predictions', description: '7 advanced ML models' },
  { icon: MapPin, label: 'Real-time POI Mapping', description: 'Interactive crowd heatmaps' },
  { icon: Cloud, label: 'Context-Aware', description: 'Weather, events & holidays' },
  { icon: MessageSquare, label: 'Conversational AI', description: 'Natural language queries' },
];

const stats = [
  { value: '8+', label: 'Points of Interest' },
  { value: '7', label: 'Prediction Models' },
  { value: '94.1%', label: 'Best Accuracy (R²)' },
  { value: '24h', label: 'Forecast Horizon' },
];

export function HeroSection({ onExplore }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-blue-50 dark:to-blue-950/20">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      
      <div className="container relative px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Badge variant="secondary" className="px-4 py-1.5 text-sm font-medium gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                Master's Thesis Project - University of Bamberg
              </Badge>
            </motion.div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                  TouriSense.AI
                </span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground/90">
                Smart Tourist Navigation with Crowd Prediction
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                An AI-powered platform that forecasts crowd intensity at tourist hotspots 
                using advanced machine learning models, integrating contextual factors 
                like weather, holidays, and local events.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-background/50 border"
                  >
                    <div className="p-2 rounded-md bg-gradient-to-br from-blue-500/10 to-purple-500/10">
                      <Icon className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{feature.label}</p>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" onClick={onExplore} className="gap-2">
                <MapPin className="h-4 w-4" />
                Explore Dashboard
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                View Models
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Stats & Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative bg-gradient-to-br from-background to-muted/50 rounded-2xl border shadow-xl p-6 space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 border"
                  >
                    <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {stat.value}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Mini Prediction Preview */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Live Crowd Prediction</span>
                  <Badge variant="outline" className="text-xs">Bamberg Cathedral</Badge>
                </div>
                <div className="h-24 bg-gradient-to-t from-blue-500/20 to-transparent rounded-lg flex items-end justify-around px-2 pb-2 gap-1">
                  {[65, 72, 80, 85, 78, 70, 62].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 0.8 + i * 0.05, duration: 0.5 }}
                      className="w-6 bg-gradient-to-t from-blue-600 to-purple-500 rounded-t-sm"
                    />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Now</span>
                  <span>+6h</span>
                </div>
              </div>

              {/* Context Factors */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Cloud className="h-4 w-4 text-blue-500" />
                    <span>18°C</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-orange-500" />
                    <span>Weekend</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-green-500" />
                    <span>+15%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 bg-card border rounded-lg p-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-full bg-green-100 dark:bg-green-900">
                  <TrendingUp className="h-3 w-3 text-green-600" />
                </div>
                <div className="text-xs">
                  <p className="font-medium">Prediction Accuracy</p>
                  <p className="text-green-600">94.1% R² Score</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 bg-card border rounded-lg p-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-full bg-blue-100 dark:bg-blue-900">
                  <Brain className="h-3 w-3 text-blue-600" />
                </div>
                <div className="text-xs">
                  <p className="font-medium">Best Model</p>
                  <p className="text-blue-600">Transformer</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex justify-center mt-12"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="cursor-pointer"
            onClick={onExplore}
          >
            <ChevronDown className="h-6 w-6 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
