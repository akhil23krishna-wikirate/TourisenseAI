'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Star,
  Clock,
  Users,
  MapPin,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowRight,
  ChevronRight,
  Heart,
  Share2,
  Calendar
} from 'lucide-react';
import type { PointOfInterest, ActivityCategory, CrowdLevel } from '@/types/tourisense';
import { bambergPOIs, activityCategories } from '@/lib/data/bambergData';
import { crowdLevelColors } from '@/types/tourisense';

interface PlacesExplorerProps {
  selectedCategory: ActivityCategory | 'all';
  setSelectedCategory: (cat: ActivityCategory | 'all') => void;
  onPOISelect: (poi: PointOfInterest) => void;
}

export function PlacesExplorer({ selectedCategory, setSelectedCategory, onPOISelect }: PlacesExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'crowd' | 'name'>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [hoveredPOI, setHoveredPOI] = useState<string | null>(null);

  const categories = Object.entries(activityCategories).map(([key, value]) => ({
    id: key as ActivityCategory,
    ...value,
  }));

  // Filter and sort POIs
  const filteredPOIs = useMemo(() => {
    let result = [...bambergPOIs];

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(poi =>
        poi.activityCategories.includes(selectedCategory)
      );
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(poi =>
        poi.name.toLowerCase().includes(query) ||
        poi.name_de.toLowerCase().includes(query) ||
        poi.description.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (sortBy) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'crowd':
        result.sort((a, b) => a.currentCrowd.percentage - b.currentCrowd.percentage);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return <TrendingUp className="h-3 w-3 text-red-500" />;
      case 'decreasing':
        return <TrendingDown className="h-3 w-3 text-green-500" />;
      default:
        return <Minus className="h-3 w-3 text-yellow-500" />;
    }
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4">
            <MapPin className="h-3 w-3 mr-1" />
            Explore Places
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Discover Bamberg&apos;s Treasures
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From historic landmarks to scenic cycling routes, find the perfect experience
          </p>
        </motion.div>

        {/* Category Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory('all')}
            className="rounded-full"
          >
            All Places
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="rounded-full gap-1.5"
            >
              <span>{category.icon}</span>
              {category.label}
            </Button>
          ))}
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search places, activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </motion.div>

        {/* Results Count */}
        <p className="text-sm text-muted-foreground mb-2">
          Showing {filteredPOIs.length} places
          {selectedCategory !== 'all' && (
            <span> in <Badge variant="outline" className="ml-1">
              {categories.find(c => c.id === selectedCategory)?.icon} {categories.find(c => c.id === selectedCategory)?.label}
            </Badge></span>
          )}
        </p>

        {/* Places Grid */}
        <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPOIs.map((poi, index) => (
              <motion.div
                key={poi.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                onMouseEnter={() => setHoveredPOI(poi.id)}
                onMouseLeave={() => setHoveredPOI(null)}
              >
                <Card className="h-full overflow-hidden hover:shadow-lg transition-all group cursor-pointer">
                  {/* Image Section */}
                  <div className="relative h-34 bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl opacity-50">
                        {activityCategories[poi.activityCategories[0]]?.icon || '📍'}
                      </span>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {poi.activityCategories.slice(0, 2).map((cat) => (
                        <Badge
                          key={cat}
                          variant="secondary"
                          className="bg-white/90 text-xs"
                        >
                          {activityCategories[cat]?.icon}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <CardContent className="p-2">
                    <div className="flex items-start justify-between gap-2 ">
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground truncate">{poi.name_de}</p>

                        <h3 className="font-semibold truncate">{poi.name}</h3>
                      </div>

                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredPOIs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-semibold mb-2">No places found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or category filters
            </p>
            <Button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}>
              Clear Filters
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
