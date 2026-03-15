'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  MapPin, 
  Info, 
  Camera, 
  Compass, 
  MessageCircle, 
  BarChart3,
  Sun,
  Moon,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Building2,
  GraduationCap,
  Brain
} from 'lucide-react';
import type { UserType } from '@/types/tourisense';

interface SidebarNavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  userType: UserType;
  setUserType: (type: UserType) => void;
  onChatOpen: () => void;
}
const navItems = [
  { id: 'hero', label: 'Home', icon: MapPin, description: 'Interactive Map' },
  { id: 'about', label: 'About Bamberg', icon: Info, description: 'UNESCO Heritage' },
  { id: 'prediction', label: 'Predictions', icon: BarChart3, description: 'AI Crowd Forecast' },
  { id: 'explore', label: 'Places', icon: Compass, description: 'Explore POIs' },
  { id: 'gallery', label: 'Gallery', icon: Camera, description: 'Photo Gallery' },
];

export function SidebarNavigation({ 
  activeSection, 
  setActiveSection, 
  userType, 
  setUserType,
  onChatOpen 
}: SidebarNavigationProps) {
  const { theme, setTheme } = useTheme();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-16 border-b bg-background/95 backdrop-blur border-green-100 dark:border-green-900/50">
        <div className="flex items-center justify-between h-full px-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                T
              </div>
              <span className="font-semibold">TouriSense.AI</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button 
              size="sm" 
              onClick={onChatOpen} 
              className="gap-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">AI Chat</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-50 bg-black/50"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 20 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 z-50 w-72 bg-background border-r border-green-100 dark:border-green-900/50 shadow-xl"
            >
              <SidebarContent
                activeSection={activeSection}
                setActiveSection={handleNavClick}
                userType={userType}
                setUserType={setUserType}
                onChatOpen={() => { onChatOpen(); setMobileOpen(false); }}
                isCollapsed={false}
                onClose={() => setMobileOpen(false)}
                onCollapse={() => {}}
                isMobile
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 72 : 220 }}
        className="hidden lg:flex fixed left-0 top-0 bottom-0 z-40 flex-col bg-background border-r border-green-100 dark:border-green-900/50"
      >
        <SidebarContent
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          userType={userType}
          setUserType={setUserType}
          onChatOpen={onChatOpen}
          isCollapsed={isCollapsed}
          onCollapse={() => setIsCollapsed(!isCollapsed)}
        />
      </motion.aside>

      {/* Collapse Toggle Button - Desktop Only */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="hidden lg:flex fixed top-1/2 -translate-y-1/2 z-50 h-8 w-6 rounded-l-none rounded-r-lg border-l-0 border-green-200 dark:border-green-800 shadow-sm transition-all hover:bg-green-50 dark:hover:bg-green-900/30"
        style={{ left: isCollapsed ? 72 : 220 }}
      >
        {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </Button>
    </>
  );
}

interface SidebarContentProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  userType: UserType;
  setUserType: (type: UserType) => void;
  onChatOpen: () => void;
  isCollapsed: boolean;
  onClose?: () => void;
  onCollapse?: () => void;
  isMobile?: boolean;
}

function SidebarContent({
  activeSection,
  setActiveSection,
  userType,
  setUserType,
  onChatOpen,
  isCollapsed,
  onClose,
  isMobile = false,
}: SidebarContentProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col  relative">
      {/* Mobile Close Button */}
      {isMobile && onClose && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 z-10"
        >
          <X className="h-5 w-5" />
        </Button>
      )}

      {/* Logo Header */}
      <div className={`flex items-center gap-3 p-4 border-b border-green-100 dark:border-green-900/50 ${isCollapsed ? 'justify-center' : ''}`}>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-lg shadow-green-500/25">
          T
        </div>
        {!isCollapsed && (
          <div className="min-w-0">
            <h1 className="font-bold text-lg leading-tight">TouriSense.AI</h1>
            <p className="text-xs text-muted-foreground truncate">Smart Tourist Navigation</p>
          </div>
        )}
      </div>

      {/* Thesis Badge */}
      {!isCollapsed && (
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <GraduationCap className="h-4 w-4 text-green-600 dark:text-green-400" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium truncate">Master&apos;s Thesis Project</p>
              <p className="text-[10px] text-muted-foreground">University of Bamberg</p>
            </div>
          </div>
        </div>
      )}

      <Separator className="bg-green-100 dark:bg-green-900/50" />

      {/* Navigation Links */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all
                ${isCollapsed ? 'justify-center' : ''}
                ${isActive 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md shadow-green-500/20' 
                  : 'hover:bg-green-50 dark:hover:bg-green-900/20 text-foreground'
                }
              `}
            >
              <Icon className={`h-5 w-5 flex-shrink-0 ${isActive ? '' : 'text-green-600 dark:text-green-400'}`} />
              {!isCollapsed && (
                <div className="text-left min-w-0">
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className={`text-xs truncate ${isActive ? 'text-white/80' : 'text-muted-foreground'}`}>
                    {item.description}
                  </p>
                </div>
              )}
            </button>
          );
        })}

        {/* AI Chat Button */}
        <Separator className="my-3 bg-green-100 dark:bg-green-900/50" />
        <button
          onClick={onChatOpen}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all
            ${isCollapsed ? 'justify-center' : ''}
            bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 border border-green-200 dark:border-green-800
          `}
        >
          <Brain className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
          {!isCollapsed && (
            <div className="text-left min-w-0">
              <p className="font-medium text-sm text-green-700 dark:text-green-300">AI Assistant</p>
              <p className="text-xs text-muted-foreground">Chat with TouriSense</p>
            </div>
          )}
        </button>
      </nav>

      <Separator className="bg-green-100 dark:bg-green-900/50" />

      {/* User Type Toggle */}
    

      {/* Footer */}
      <div className={`p-3 border-t border-green-100 dark:border-green-900/50 ${isCollapsed ? 'flex justify-center' : ''}`}>
        {isCollapsed ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="h-9 w-9 hover:bg-green-50 dark:hover:bg-green-900/20"
          >
          </Button>
        ) : (
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">© 2026 TouriSense.AI</p>
          </div>
        )}
      </div>
    </div>
  );
}
