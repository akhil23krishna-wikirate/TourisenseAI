'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import BambergMap from '../tourisense/BambergMap';
import { 
  Landmark, 
  Users, 
  Beer, 
  Church, 
  Calendar,
  MapPin,
  Award,
  Clock,
  ArrowRight
} from 'lucide-react';
import { bambergInfo } from '@/lib/data/bambergData';

export function AboutBamberg() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4">
            <Award className="h-3 w-3 mr-1" />
            UNESCO World Heritage Since 1993
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Discover Bamberg
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A medieval masterpiece nestled in the heart of Franconia, Bavaria
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-4">
                The Rome of Franconia
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {bambergInfo.description}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {bambergInfo.descriptionShort}
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-3">
              <h4 className="font-semibold">Why Visit Bamberg?</h4>
              <ul className="space-y-2">
                {bambergInfo.highlights.map((highlight, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>{highlight}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
           <BambergMap />
          </motion.div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-4 gap-6 mt-6">
          {[
            { 
              icon: Landmark, 
              title: 'Historic Architecture', 
              description: 'Medieval and baroque buildings spanning 1,000 years of history',
              color: 'text-purple-500',
              bg: 'bg-purple-100 dark:bg-purple-900/30'
            },
            { 
              icon: Beer, 
              title: 'Brewery Culture', 
              description: '9 local breweries producing unique Rauchbier (smoked beer)',
              color: 'text-orange-500',
              bg: 'bg-orange-100 dark:bg-orange-900/30'
            },
            { 
              icon: Church, 
              title: 'Seven Hills', 
              description: 'Each hill crowned with a beautiful church, like Rome',
              color: 'text-blue-500',
              bg: 'bg-blue-100 dark:bg-blue-900/30'
            },
            { 
              icon: Users, 
              title: 'University Town', 
              description: 'Vibrant academic community since 1647',
              color: 'text-green-500',
              bg: 'bg-green-100 dark:bg-green-900/30'
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className=" hover:shadow-lg transition-shadow">
                  <CardContent className="p-2">
                    <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                      <Icon className={`h-6 w-6 ${feature.color}`} />
                    </div>
                    <h4 className="font-semibold mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
