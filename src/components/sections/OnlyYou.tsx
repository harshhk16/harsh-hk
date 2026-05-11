"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion, AnimatePresence } from 'framer-motion';

export default function OnlyYouSection({ isActive }: { isActive: boolean }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setRevealed(false);
    }
  }, [isActive]);

  const mainImage = PlaceHolderImages.find(img => img.id === 'only_you_main')?.imageUrl;

  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-center py-12 px-6 text-center">
      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="reveal-screen"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.2, filter: 'blur(15px)' }}
            transition={{ duration: 1.2 }}
            className="cursor-pointer group flex flex-col items-center"
            onClick={() => setRevealed(true)}
          >
            <motion.h1
              animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.02, 1] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="font-headline text-7xl md:text-[10rem] text-black/80 neon-text-blue tracking-tighter"
            >
              Rashmi
            </motion.h1>
            <div className="mt-8 flex items-center gap-4 text-primary/40 font-body uppercase tracking-[0.4em] text-xs">
              <div className="w-12 h-[1px] bg-primary/20" />
              <span>Tap the name</span>
              <div className="w-12 h-[1px] bg-primary/20" />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content-screen"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center max-w-4xl w-full"
          >
            {/* Audio integration starts from 14s */}
            <div className="hidden">
              <iframe 
                width="1" height="1" 
                src="https://www.youtube.com/embed/NecYaUDyJRg?autoplay=1&start=14" 
                allow="autoplay"
              ></iframe>
            </div>

            <div className="relative group p-6 glass rounded-[3rem] overflow-hidden shadow-[0_30px_80px_rgba(13,148,255,0.1)]">
              <motion.div
                initial={{ scale: 1.05, filter: 'blur(10px)' }}
                animate={{ scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 2 }}
                className="relative aspect-square w-full max-w-lg rounded-[2rem] overflow-hidden z-10"
              >
                {mainImage && (
                  <Image
                    src={mainImage}
                    alt="Eternal Moment"
                    fill
                    className="object-cover transition-transform duration-[3s] hover:scale-110"
                  />
                )}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-16"
            >
              <h3 className="font-headline text-4xl md:text-6xl text-black/80 mb-6">Forever & Always</h3>
              <p className="font-body text-primary/60 text-lg md:text-2xl italic max-w-3xl leading-relaxed">
                "In your light, I learn how to love. In your beauty, how to make poems. You dance inside my chest where no one sees you."
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}