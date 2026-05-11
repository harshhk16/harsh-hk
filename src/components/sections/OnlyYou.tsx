"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { Play, Pause, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FloatingParticles } from '@/components/FloatingParticles';

export default function OnlyYouSection({ isActive }: { isActive: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setIsPlaying(false);
      return;
    }
    return () => setIsPlaying(false);
  }, [isActive]);

  const mainImage = PlaceHolderImages.find(img => img.id === 'only_you_main')?.imageUrl;

  return (
    <div className="relative min-h-[90vh] flex flex-col items-center py-8 px-4 overflow-hidden">
      {/* Optimized Floating Hearts */}
      <FloatingParticles active={isActive} />

      {isPlaying && isActive && (
        <div className="hidden">
          <iframe 
            width="1" height="1" 
            src="https://www.youtube.com/embed/NecYaUDyJRg?autoplay=1&start=14" 
            allow="autoplay"
          ></iframe>
        </div>
      )}

      {!isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ 
            opacity: { duration: 1 },
            y: { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
          }}
          className="relative z-20 mb-8 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary/70 font-bold mb-2">Play Our Song</span>
          <ArrowDown size={28} className="text-primary/50" />
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-20 mb-12"
      >
        <motion.button
          onClick={() => setIsPlaying(!isPlaying)}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center glass border-white transition-colors duration-500",
            isPlaying ? "text-primary" : "text-black"
          )}
        >
          {isPlaying ? (
            <Pause size={32} fill="currentColor" />
          ) : (
            <Play size={32} fill="currentColor" className="ml-1" />
          )}
        </motion.button>
      </motion.div>

      <div className="relative z-10 w-full max-w-2xl px-2 flex justify-center items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1.05 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ willChange: 'transform, opacity' }}
          className="relative w-full aspect-square"
        >
          {mainImage && (
            <Image
              src={mainImage}
              alt=""
              fill
              className="object-contain"
              priority
              sizes="(max-width: 768px) 100vw, 600px"
            />
          )}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-16 text-center relative z-10"
      >
        <p className="font-body text-black/60 text-xl md:text-3xl italic font-medium tracking-wide leading-relaxed px-6">
          "In every lifetime, it will always be you."
        </p>
      </motion.div>
    </div>
  );
}