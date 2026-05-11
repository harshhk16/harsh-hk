"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { Play, Pause, Heart, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function OnlyYouSection({ isActive }: { isActive: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [localHearts, setLocalHearts] = useState<{ id: number; x: number; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate many hearts for an immersive section
    const hearts = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 18 + 10,
      duration: Math.random() * 8 + 8,
      delay: Math.random() * -20,
    }));
    setLocalHearts(hearts);
    
    return () => setIsPlaying(false);
  }, []);

  const mainImage = PlaceHolderImages.find(img => img.id === 'only_you_main')?.imageUrl;

  return (
    <div className="relative min-h-[90vh] flex flex-col items-center py-8 px-4 overflow-hidden">
      {/* Local Immersive Hearts - Magical Atmosphere */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {localHearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: '110vh', opacity: 0 }}
            animate={{ 
              y: '-20vh', 
              opacity: [0, 0.45, 0],
              x: [0, Math.sin(h.id) * 40, 0]
            }}
            transition={{ 
              duration: h.duration, 
              repeat: Infinity, 
              delay: h.delay,
              ease: "linear"
            }}
            className="absolute"
            style={{ left: `${h.x}%` }}
          >
            <Heart 
              size={h.size} 
              className="text-primary/50 fill-primary/20 blur-[1px]" 
              style={{ filter: 'drop-shadow(0 0 12px rgba(13,148,255,0.45))' }}
            />
          </motion.div>
        ))}
      </div>

      {/* Hidden Audio via YouTube IFrame */}
      {isPlaying && isActive && (
        <div className="hidden">
          <iframe 
            width="1" height="1" 
            src="https://www.youtube.com/embed/NecYaUDyJRg?autoplay=1&start=14" 
            allow="autoplay"
          ></iframe>
        </div>
      )}

      {/* Big Animated Arrow Indicator - Guidance */}
      {!isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: [0, 15, 0] }}
          transition={{ 
            opacity: { duration: 1 },
            y: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
          }}
          className="relative z-20 mb-4 flex flex-col items-center"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-primary font-bold mb-2">Play Our Song</span>
          <ArrowDown size={32} strokeWidth={3} className="text-primary drop-shadow-[0_0_8px_rgba(13,148,255,0.5)]" />
        </motion.div>
      )}

      {/* LARGE Luxury Music Controller */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-20 mb-8"
      >
        <motion.button
          onClick={() => setIsPlaying(!isPlaying)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ 
            y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
            default: { duration: 0.5 }
          }}
          className={cn(
            "w-24 h-24 rounded-full flex items-center justify-center glass border-white/90 shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-700",
            isPlaying ? "bg-primary/20 text-primary" : "bg-white/95 text-black"
          )}
        >
          {isPlaying ? (
            <Pause size={40} fill="currentColor" className="animate-pulse" />
          ) : (
            <Play size={40} fill="currentColor" className="ml-1.5" />
          )}
        </motion.button>
        <div className="absolute -inset-6 bg-primary/10 blur-3xl rounded-full -z-10 animate-pulse-soft" />
      </motion.div>

      {/* BIG Hero PNG Image - Transparent and Clean */}
      <div className="relative z-10 w-full max-w-2xl px-6 py-10 overflow-visible flex justify-center items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            rotate: [-1.2, 1.2, -1.2],
            y: [-12, 12, -12]
          }}
          transition={{ 
            opacity: { duration: 2 },
            scale: { duration: 2 },
            rotate: { repeat: Infinity, duration: 10, ease: "easeInOut" },
            y: { repeat: Infinity, duration: 12, ease: "easeInOut" }
          }}
          className="relative w-full aspect-square"
          style={{ 
            filter: 'drop-shadow(0 25px 40px rgba(0,0,0,0.06))' 
          }}
        >
          {mainImage && (
            <Image
              src={mainImage}
              alt="Only You Hero"
              fill
              className="object-contain"
              priority
            />
          )}
        </motion.div>
      </div>

      {/* Emotional Romantic Footer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1.5 }}
        className="mt-4 text-center relative z-10"
      >
        <div className="h-[1px] w-24 bg-primary/20 mx-auto mb-6" />
        <p className="font-body text-black/60 text-xl md:text-2xl italic font-medium tracking-wider">
          "In every lifetime, it will always be you."
        </p>
      </motion.div>
    </div>
  );
}
