'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Camera, X, Heart, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  {
    id: 1,
    title: 'Altenburg Castle',
    category: 'architecture',
    image: '/images/bamberg/altenburg.jpg',
  },
  {
    id: 2,
    title: 'Bamberg at Night',
    category: 'scenic',
    image: '/images/bamberg/at_night.jpg',
  },
  {
    id: 3,
    title: 'Traditional Brewery',
    category: 'culture',
    image: '/images/bamberg/brewery.jpg',
  },
  {
    id: 4,
    title: 'Cathedral Interior',
    category: 'architecture',
    image: '/images/bamberg/catherdral_interior.jpg',
  },
  {
    id: 5,
    title: 'Little Venice',
    category: 'scenic',
    image: '/images/bamberg/little_venice.jpg',
  },
  {
    id: 6,
    title: 'Market Square',
    category: 'culture',
    image: '/images/bamberg/market_square.webp',
  },
  {
    id: 7,
    title: 'Michaelsberg Abbey',
    category: 'architecture',
    image: '/images/bamberg/micheals_abbey.jpg',
  },
  {
    id: 8,
    title: 'Old Town',
    category: 'architecture',
    image: '/images/bamberg/old_town.jpg',
  },
  {
    id: 9,
    title: 'Regnitz River',
    category: 'nature',
    image: '/images/bamberg/regnitz.webp',
  },
  {
    id: 10,
    title: 'Rose Garden',
    category: 'nature',
    image: '/images/bamberg/rose_garden.jpg',
  },
  {
    id: 11,
    title: 'Seven Hills View',
    category: 'scenic',
    image: '/images/bamberg/sevenhills.jpg',
  },
];

export function AnimatedPhotoGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll animation
  useEffect(() => {
    if (isPaused || !scrollRef.current) return;

    const scrollContainer = scrollRef.current;
    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      scrollPosition += scrollSpeed;

      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }

      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  const allImages = [...galleryImages, ...galleryImages];

  const navigate = (direction: 'prev' | 'next') => {
    if (selectedIndex === null) return;

    const newIndex =
      direction === 'prev'
        ? (selectedIndex - 1 + galleryImages.length) % galleryImages.length
        : (selectedIndex + 1) % galleryImages.length;

    setSelectedIndex(newIndex);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-green-50/30 dark:to-green-950/10 overflow-hidden">
      <div className="container px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-green-100 dark:bg-green-900/30">
            <Camera className="h-3 w-3 mr-1" />
            Photo Gallery
          </Badge>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Stunning <span className="text-green-600">Bamberg</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore Bamberg through stunning photos of its historic landmarks,
            scenic rivers, and cultural highlights.
          </p>
        </motion.div>

        {/* Gallery */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >

          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-hidden pb-4"
          >
            {allImages.map((image, index) => (
              <motion.div
                key={`${image.id}-${index}`}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex-shrink-0 cursor-pointer group"
                onClick={() => setSelectedIndex(index % galleryImages.length)}
              >
                <Card className="w-64 h-80 overflow-hidden border-0 shadow-xl">

                  <div className="relative w-full h-full">

                    <Image
                      src={image.image}
                      alt={image.title}
                      fill
                      className="object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">

                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-semibold text-lg">
                          {image.title}
                        </p>

                        <Badge className="mt-1 bg-white/20 text-white border-white/30 text-xs">
                          {image.category}
                        </Badge>
                      </div>

                    </div>

                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart className="h-5 w-5 text-white" />
                    </div>

                  </div>

                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Viewer */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >

            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 text-white"
            >
              <X size={32} />
            </button>

            <button
              onClick={() => navigate('prev')}
              className="absolute left-6 text-white"
            >
              <ChevronLeft size={40} />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="relative w-[90vw] h-[80vh]"
            >
              <Image
                src={galleryImages[selectedIndex].image}
                alt={galleryImages[selectedIndex].title}
                fill
                className="object-contain"
              />
            </motion.div>

            <button
              onClick={() => navigate('next')}
              className="absolute right-6 text-white"
            >
              <ChevronRight size={40} />
            </button>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}