'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  MapPin,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Heart
} from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-gradient-to-b from-background to-muted/30">
      <div className="container px-4 py-4">
        <div className="flex gap-6 justify-between ">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">
                T
              </div>
              <div>
                <h3 className="font-bold">TouriSense.AI</h3>
                <p className="text-xs text-muted-foreground">Smart Tourist Navigation</p>
                <p className="text-xs text-muted-foreground">Bamberg, Bavaria, Germany</p>

              </div>

            </div>

          </div>
          {/* Copyright */}
          <div className="flex-col text-sm text-muted-foreground ">

            <p className="flex items-center  gap-1">
              © {currentYear} TouriSense.AI — Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> in Bamberg
            </p>
            <p className="mt-1">
              Master&apos;s Thesis Research Project — All rights reserved
            </p>

          </div>
          {/* University */}
          <div>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium">University of Bamberg</p>
                  <p className="text-muted-foreground">Mobi Chair - Mobility Research</p>
                  <p className="text-muted-foreground">
                    akhil.krishna@stud.uni-bamberg.de
                  </p>
                </div>

              </div>

            </div>
          </div>
        </div>




      </div>
    </footer>
  );
}
