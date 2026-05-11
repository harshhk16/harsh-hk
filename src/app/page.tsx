"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Navigation } from '@/components/Navigation';
import { FloatingParticles } from '@/components/FloatingParticles';
import { SectionTransition } from '@/components/SectionTransition';
import HomeSection from '@/components/sections/Home';
import MyHeartSection from '@/components/sections/MyHeart';
import SukoonSection from '@/components/sections/Sukoon';
import OnlyYouSection from '@/components/sections/OnlyYou';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'home' | 'heart' | 'sukoon' | 'only_you';

export default function SoulfulSerenade() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [activeTab, loading]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const bgImage = PlaceHolderImages.find(img => img.id === 'global_background')?.imageUrl;

  // Determine heart density based on active tab
  const getHeartDensity = () => {
    if (activeTab === 'heart') return 'ultra';
    if (activeTab === 'sukoon' || activeTab === 'home') return 'high';
    return 'normal';
  };

  return (
    <main className="relative min-h-screen">
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="text-primary"
            >
              <svg viewBox="0 0 24 24" className="w-12 h-12" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
            <h2 className="mt-6 font-headline text-sm tracking-[0.5em] uppercase text-black/40">
              Serenade
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed inset-0 z-0 bg-white">
        {bgImage && (
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={bgImage}
              alt=""
              fill
              className="object-cover opacity-[0.1]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/30" />
            <div className="absolute inset-0 bg-spiritual-fog" />
          </div>
        )}
      </div>

      {/* Global Background Blue Hearts - Tab-specific density */}
      <FloatingParticles 
        key={`global-particles-${activeTab}`} 
        active={!loading} 
        density={getHeartDensity()} 
      />

      <div className="relative z-20 min-h-screen">
        <SectionTransition isActive={activeTab === 'home'}>
          <HomeSection />
        </SectionTransition>

        <SectionTransition isActive={activeTab === 'heart'}>
          <MyHeartSection isActive={activeTab === 'heart'} />
        </SectionTransition>

        <SectionTransition isActive={activeTab === 'sukoon'}>
          <SukoonSection isActive={activeTab === 'sukoon'} />
        </SectionTransition>

        <SectionTransition isActive={activeTab === 'only_you'}>
          <OnlyYouSection isActive={activeTab === 'only_you'} />
        </SectionTransition>
      </div>

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </main>
  );
}