'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  User, 
  Building2, 
  Compass,
  Sun,
  Moon,
  Menu,
  X,
  MapPin,
  BarChart3,
  Info,
  Camera
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTheme } from 'next-themes';
import type { UserType } from '@/types/tourisense';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  userType: UserType;
  setUserType: (type: UserType) => void;
  onChatOpen: () => void;
}

const navItems = [
  { id: 'hero', label: 'Home', icon: MapPin },
  { id: 'about', label: 'About Bamberg', icon: Info },
  { id: 'prediction', label: 'Predictions', icon: BarChart3 },
  { id: 'explore', label: 'Places', icon: MapPin },
  { id: 'gallery', label: 'Gallery', icon: Camera },
];

export function Navigation({ 
  activeSection, 
  setActiveSection, 
  userType, 
  setUserType,
  onChatOpen
}: NavigationProps) {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white font-bold text-lg shadow-lg">
            T
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight tracking-tight">TouriSense.AI</span>
            <span className="text-xs text-muted-foreground hidden sm:block">Smart Tourist Navigation</span>
          </div>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <Button
                key={item.id}
                variant={isActive ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setActiveSection(item.id)}
                className="gap-2"
              >
                {item.label}
              </Button>
            );
          })}
        </nav>

        {/* Right Side Controls */}
        <div className="flex items-center gap-2">
          {/* User Type Toggle */}
          <div className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-muted">
            <Button
              size="sm"
              onClick={() => setUserType('tourist')}
              className="gap-1.5 h-8"
            >
              <Compass className="h-3.5 w-3.5" />
              Tourist
            </Button>
            
          </div>

          {/* Chat Button */}
          <Button
            variant="default"
            size="sm"
            onClick={onChatOpen}
            className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">AI Assistant</span>
          </Button>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="h-9 w-9"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="lg:hidden border-t bg-background"
        >
          <div className="container px-4 py-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? 'secondary' : 'ghost'}
                  className="w-full justify-start gap-2"
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              );
            })}
            <div className="pt-2 border-t">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-muted">
                <Button
                  variant={userType === 'tourist' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setUserType('tourist')}
                  className="flex-1 gap-1.5"
                >
                  <Compass className="h-3.5 w-3.5" />
                  Tourist
                </Button>
                <Button
                  variant={userType === 'planner' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setUserType('planner')}
                  className="flex-1 gap-1.5"
                >
                  <Building2 className="h-3.5 w-3.5" />
                  Planner
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
