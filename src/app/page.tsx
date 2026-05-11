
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
    // Initial loading simulation
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const bgImage = PlaceHolderImages.find(img => img.id === 'global_background')?.imageUrl;

  return (
    <main className="relative min-h-screen selection:bg-primary/50 selection:text-white">
      {/* Cinematic Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-24 h-24 text-primary"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 font-headline text-2xl tracking-widest uppercase text-white/80"
            >
              Soulful Serenade
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Background Image */}
      <div className="fixed inset-0 z-0">
        {bgImage && (
          <Image
            src={bgImage}
            alt="Sacred Background"
            fill
            className="object-cover opacity-15 grayscale-[0.5] blur-[2px]"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/40 to-background/90" />
        <div className="absolute inset-0 bg-[#191C25]/40 mix-blend-multiply" />
      </div>

      {/* Global Particles */}
      <FloatingParticles />

      {/* Sections Content */}
      <div className="relative z-20 min-h-screen">
        <SectionTransition isActive={activeTab === 'home'}>
          <HomeSection />
        </SectionTransition>

        <SectionTransition isActive={activeTab === 'heart'}>
          <MyHeartSection isActive={activeTab === 'heart'} />
        </SectionTransition>

        <SectionTransition isActive={activeTab === 'sukoon'}>
          <SukoonSection />
        </SectionTransition>

        <SectionTransition isActive={activeTab === 'only_you'}>
          <OnlyYouSection isActive={activeTab === 'only_you'} />
        </SectionTransition>
      </div>

      {/* Bottom Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </main>
  );
}
