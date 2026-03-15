'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';

import { SidebarNavigation } from '@/components/tourisense/SidebarNavigation';
import { Footer } from '@/components/tourisense/Footer';

import { HeroMapSection } from '@/components/tourisense/HeroMapSection';
import { AboutBamberg } from '@/components/tourisense/AboutBamberg';
import { PlacesExplorer } from '@/components/tourisense/PlacesExplorer';
import { AnimatedPhotoGallery } from '@/components/tourisense/AnimatedPhotoGallery';
import { FloatingChat } from "@/components/tourisense/FloatingChat";
import { TouristEssentials, EssentialsButton } from '@/components/tourisense/TouristEssentials';
import { ChatbotInterface } from '@/components/tourisense/ChatbotInterface';
import { ExitFeedbackModal } from '@/components/tourisense/ExitFeedbackModal';

import type { PointOfInterest, ActivityCategory, UserType } from '@/types/tourisense';

/* ---------------- DYNAMIC DASHBOARD ---------------- */

const PredictionDashboardDynamic = dynamic(
() => import('@/components/tourisense/PredictionDashboard').then(mod => ({ default: mod.PredictionDashboard })),
{
ssr: false,
loading: () => ( <section className="min-h-screen flex items-center justify-center bg-background"> <div className="text-center space-y-4">
<motion.div
className="w-16 h-16 mx-auto rounded-xl bg-gradient-to-br from-green-500 to-emerald-600"
animate={{ scale: [1, 1.05, 1] }}
transition={{ duration: 2, repeat: Infinity }}
/> <p className="text-muted-foreground font-medium">Loading Predictions...</p> </div> </section>
)
}
);

/* ---------------- PAGE ---------------- */

export default function Home() {

const [activeSection, setActiveSection] = useState('hero');

const [selectedPOI, setSelectedPOI] = useState<PointOfInterest | null>(null);
const [selectedCategory, setSelectedCategory] = useState<ActivityCategory | 'all'>('all');

const [mapInteracted, setMapInteracted] = useState(false);

const [isChatOpen, setIsChatOpen] = useState(false);
const [isEssentialsOpen, setIsEssentialsOpen] = useState(false);

const heroRef = useRef<HTMLDivElement>(null);
const aboutRef = useRef<HTMLDivElement>(null);
const predictionRef = useRef<HTMLDivElement>(null);
const exploreRef = useRef<HTMLDivElement>(null);
const galleryRef = useRef<HTMLDivElement>(null);

/* ---------------- SCROLL NAVIGATION ---------------- */

const scrollToSection = (sectionId: string) => {


const refs: Record<string, React.RefObject<HTMLDivElement | null>> = {
  hero: heroRef,
  about: aboutRef,
  prediction: predictionRef,
  explore: exploreRef,
  gallery: galleryRef
};

const section = refs[sectionId]?.current;

if (section) {

  const offset = 20;
  const top = section.offsetTop - offset;

  window.scrollTo({
    top,
    behavior: 'smooth'
  });

}


};

/* ---------------- ACTIVE SECTION ---------------- */

useEffect(() => {


const handleScroll = () => {

  const scrollPosition = window.scrollY + 150;

  const sections = [
    { id: 'hero', ref: heroRef },
    { id: 'about', ref: aboutRef },
    { id: 'prediction', ref: predictionRef },
    { id: 'explore', ref: exploreRef },
    { id: 'gallery', ref: galleryRef }
  ];

  for (let i = sections.length - 1; i >= 0; i--) {

    const section = sections[i];

    if (section.ref.current && section.ref.current.offsetTop <= scrollPosition) {
      setActiveSection(section.id);
      break;
    }

  }

};

window.addEventListener('scroll', handleScroll);

return () => window.removeEventListener('scroll', handleScroll);


}, []);

/* ---------------- PAGE ---------------- */

return (


<div className="min-h-screen bg-background">

  <SidebarNavigation
    activeSection={activeSection}
    setActiveSection={(id) => scrollToSection(id)}
    onChatOpen={() => setIsChatOpen(true)}
    userType={'tourist'}
    setUserType={function (type: UserType): void {
      throw new Error('Function not implemented.');
    }}
  />

  <main className="lg:pl-[230px] pt-16 lg:pt-0 transition-all duration-300">

    {/* HERO */}

    <div id="hero" ref={heroRef}>
      <HeroMapSection
        onPOISelect={(poi) => {
          setSelectedPOI(poi);
          setMapInteracted(true);
        }}
        onExploreMore={() => scrollToSection('explore')}
      />
    </div>

    {/* ABOUT */}

    <div id="about" ref={aboutRef}>
      <AboutBamberg />
    </div>

    {/* PREDICTIONS */}

    <div id="prediction" ref={predictionRef}>
      <PredictionDashboardDynamic
        selectedPOI={selectedPOI}
        setSelectedPOI={(poi) => {
          setSelectedPOI(poi);
          setMapInteracted(true);
        }}
      />
    </div>

    {/* EXPLORE */}

    <div id="explore" ref={exploreRef}>
      <PlacesExplorer
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onPOISelect={(poi) => {

          setSelectedPOI(poi);
          setMapInteracted(true);

          scrollToSection('prediction');

        }}
      />
    </div>

    {/* GALLERY */}

    <div id="gallery" ref={galleryRef}>
      <AnimatedPhotoGallery />
    </div>

    <Footer />

  </main>

  {/* CHATBOT */}

  <AnimatePresence>

    {isChatOpen && (

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsChatOpen(false)}
      >

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="w-full max-w-lg h-[600px] max-h-[85vh] bg-background rounded-2xl shadow-2xl border border-green-100 dark:border-green-900/50 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >

          <ChatbotInterface
            onPOISelect={(poi) => {

              setSelectedPOI(poi);
              setMapInteracted(true);

              setIsChatOpen(false);
              scrollToSection('prediction');

            }}
            onClose={() => setIsChatOpen(false)}
          />

        </motion.div>

      </motion.div>

    )}

  </AnimatePresence>

  {/* TOURIST ESSENTIALS */}

  <div>

    <EssentialsButton onClick={() => setIsEssentialsOpen(true)} />

    <FloatingChat onClick={() => setIsChatOpen(true)} />

    <TouristEssentials
      isOpen={isEssentialsOpen}
      onClose={() => setIsEssentialsOpen(false)}
    />

  </div>

  {/* EXIT FEEDBACK MODAL */}

  <ExitFeedbackModal
    selectedPOI={!!selectedPOI}
    mapInteracted={mapInteracted}
  />

</div>


);

}
