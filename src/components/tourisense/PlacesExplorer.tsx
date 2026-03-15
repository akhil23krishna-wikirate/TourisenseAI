'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  MapPin,
  Search,
} from 'lucide-react';

type ActivityCategory =
  | 'architecture'
  | 'nature'
  | 'culture'
  | 'viewpoint'
  | 'food';

interface PointOfInterest {
  id: string;
  name: string;
  name_de: string;
  description: string;
  rating: number;
  image: string;
  activityCategories: ActivityCategory[];
}

interface PlacesExplorerProps {
  selectedCategory: ActivityCategory | 'all';
  setSelectedCategory: (cat: ActivityCategory | 'all') => void;
  onPOISelect: (poi: PointOfInterest) => void;
}

/* ---------------------------------------------------- */
/* Bamberg POI Data with DIRECT IMAGE LINKS */
/* ---------------------------------------------------- */

const bambergPOIs: PointOfInterest[] = [
  {
    id: 'cathedral',
    name: 'Bamberg Cathedral',
    name_de: 'Bamberger Dom',
    description: 'Historic cathedral from the 13th century',
    rating: 4.8,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/6/6b/Bamberger_Dom_von_S%C3%BCdwesten.jpg',
    activityCategories: ['architecture'],
  },
  {
    id: 'altes-rathaus',
    name: 'Old Town Hall',
    name_de: 'Altes Rathaus',
    description: 'Town hall built in the middle of the river',
    rating: 4.9,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/4/4c/Bamberg_Altes_Rathaus_BW_1.JPG',
    activityCategories: ['architecture', 'culture'],
  },
  {
    id: 'little-venice',
    name: 'Little Venice',
    name_de: 'Klein Venedig',
    description: 'Historic fishermen houses along the river',
    rating: 4.7,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/3/3c/Bamberg_Klein_Venedig.jpg',
    activityCategories: ['nature', 'culture'],
  },
  {
    id: 'michaelsberg',
    name: 'Michaelsberg Abbey',
    name_de: 'Kloster Michaelsberg',
    description: 'Historic monastery overlooking the city',
    rating: 4.6,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/6/64/Kloster_Michaelsberg_Bamberg.jpg',
    activityCategories: ['architecture'],
  },
  {
    id: 'altenburg',
    name: 'Altenburg Castle',
    name_de: 'Burg Altenburg',
    description: 'Medieval castle on the highest hill of Bamberg',
    rating: 4.6,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/2/25/Burg_Altenburg_Bamberg.jpg',
    activityCategories: ['architecture', 'viewpoint'],
  },
  {
    id: 'rose-garden',
    name: 'Rose Garden',
    name_de: 'Rosengarten',
    description: 'Beautiful garden behind Neue Residenz',
    rating: 4.7,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/1/12/Rosengarten_Bamberg.jpg',
    activityCategories: ['nature'],
  },
  {
    id: 'regnitz',
    name: 'Regnitz River Walk',
    name_de: 'Regnitzufer',
    description: 'Scenic walking path along the river',
    rating: 4.6,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/9/9d/Bamberg_Regnitz.jpg',
    activityCategories: ['nature'],
  },
  {
    id: 'market-square',
    name: 'Market Square',
    name_de: 'Maximiliansplatz',
    description: 'Central market area of Bamberg',
    rating: 4.5,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/7/7a/Maximiliansplatz_Bamberg.jpg',
    activityCategories: ['culture'],
  },
];

/* ---------------------------------------------------- */
/* Category Labels */
/* ---------------------------------------------------- */

const activityCategories = {
  architecture: { label: 'Architecture', icon: '🏛️' },
  nature: { label: 'Nature', icon: '🌿' },
  culture: { label: 'Culture', icon: '🎭' },
  viewpoint: { label: 'Viewpoints', icon: '🌄' },
  food: { label: 'Food', icon: '🍺' },
};

export function PlacesExplorer({
  selectedCategory,
  setSelectedCategory,
  onPOISelect,
}: PlacesExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = Object.entries(activityCategories).map(([key, value]) => ({
    id: key as ActivityCategory,
    ...value,
  }));

  const filteredPOIs = useMemo(() => {
    let result = [...bambergPOIs];

    if (selectedCategory !== 'all') {
      result = result.filter((poi) =>
        poi.activityCategories.includes(selectedCategory)
      );
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();

      result = result.filter(
        (poi) =>
          poi.name.toLowerCase().includes(query) ||
          poi.name_de.toLowerCase().includes(query)
      );
    }

    return result;
  }, [selectedCategory, searchQuery]);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">

        {/* Header */}

        <div className="text-center mb-12">
          <Badge className="mb-4">
            <MapPin className="h-3 w-3 mr-1" />
            Explore Places
          </Badge>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Discover Bamberg's Treasures
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            From historic landmarks to scenic viewpoints
          </p>
        </div>

        {/* Category Pills */}

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory('all')}
          >
            All Places
          </Button>

          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.icon} {category.label}
            </Button>
          ))}
        </div>

        {/* Search */}

        <div className="relative mb-8 max-w-lg mx-auto">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

          <Input
            placeholder="Search places..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Grid */}

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">

          <AnimatePresence>

            {filteredPOIs.map((poi) => (

              <motion.div
                key={poi.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >

                <Card
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition"
                  onClick={() => onPOISelect(poi)}
                >

                  <div className="relative h-40">

                    <Image
                      src={poi.image}
                      alt={poi.name}
                      fill
                      className="object-cover"
                    />

                  </div>

                  <CardContent className="p-4">

                    <p className="text-xs text-muted-foreground">
                      {poi.name_de}
                    </p>

                    <h3 className="font-semibold">{poi.name}</h3>

                  </CardContent>

                </Card>

              </motion.div>

            ))}

          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}