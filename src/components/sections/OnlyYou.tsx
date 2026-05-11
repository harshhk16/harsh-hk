
"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion, AnimatePresence } from 'framer-motion';

export default function OnlyYouSection({ isActive }: { isActive: boolean }) {
  const [revealed, setRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setRevealed(false);
      setIsPlaying(false);
    }
  }, [isActive]);

  const handleClick = () => {
    setRevealed(true);
    setIsPlaying(true);
  };

  const mainImage = PlaceHolderImages.find(img => img.id === 'only_you_main')?.imageUrl;

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center py-12 px-4 text-center">
      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="reveal-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5, filter: 'blur(20px)' }}
            transition={{ duration: 1 }}
            className="cursor-pointer group"
            onClick={handleClick}
          >
            <motion.h1
              animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="font-headline text-8xl md:text-[12rem] text-white neon-text-blue tracking-tighter"
            >
              Rashmi
            </motion.h1>
            <p className="mt-8 font-body text-secondary text-lg uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
              Tap the name
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="content-screen"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center max-w-4xl"
          >
            {/* Audio integration - simulated with iframe to handle the timestamp correctly if possible, 
                otherwise we'd use a dedicated audio source link. */}
            {isPlaying && (
              <div className="hidden">
                {/* Simulated Youtube audio player starting at 14s */}
                <iframe 
                  width="1" height="1" 
                  src="https://www.youtube.com/embed/NecYaUDyJRg?autoplay=1&start=14" 
                  allow="autoplay"
                ></iframe>
              </div>
            )}

            <div className="relative group p-4 glass rounded-[2rem] overflow-hidden shadow-[0_0_60px_rgba(13,68,250,0.4)]">
              <div className="absolute inset-0 bg-primary/10 animate-pulse-slow" />
              <motion.div
                initial={{ scale: 1.1, filter: 'blur(10px)' }}
                animate={{ scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 2 }}
                className="relative aspect-square w-full max-w-md rounded-2xl overflow-hidden z-10"
              >
                {mainImage && (
                  <Image
                    src={mainImage}
                    alt="Special Moment"
                    fill
                    className="object-cover"
                  />
                )}
              </motion.div>
              <div className="absolute inset-0 z-20 pointer-events-none border-[10px] border-white/5 rounded-[2rem]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-12"
            >
              <h3 className="font-headline text-3xl md:text-5xl text-white mb-4">Forever & Always</h3>
              <p className="font-body text-secondary text-lg md:text-xl italic max-w-2xl">
                "In your light, I learn how to love. In your beauty, how to make poems. You dance inside my chest where no one sees you."
              </p>
            </motion.div>

            {/* Released Floating Hearts for this section */}
            <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
               {Array.from({ length: 15 }).map((_, i) => (
                 <motion.div
                    key={i}
                    initial={{ opacity: 0, bottom: -100, left: `${Math.random() * 100}%` }}
                    animate={{ 
                      opacity: [0, 0.8, 0], 
                      bottom: '120vh', 
                      left: [`${Math.random() * 100}%`, `${Math.random() * 100}%`] 
                    }}
                    transition={{ 
                      delay: i * 0.5, 
                      duration: 8 + Math.random() * 4, 
                      repeat: Infinity 
                    }}
                    className="absolute text-primary text-4xl"
                 >
                   ❤
                 </motion.div>
               ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
