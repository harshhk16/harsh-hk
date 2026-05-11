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
    // Generate many hearts for this section
    const hearts = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 15 + 10,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * -20,
    }));
    setLocalHearts(hearts);
    
    return () => setIsPlaying(false);
  }, []);

  const mainImage = PlaceHolderImages.find(img => img.id === 'only_you_main')?.imageUrl;

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center py-12 px-6 overflow-hidden">
      {/* Local Immersive Hearts */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {localHearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: '110vh', opacity: 0 }}
            animate={{ 
              y: '-20vh', 
              opacity: [0, 0.4, 0],
              x: [0, Math.sin(h.id) * 30, 0]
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
              className="text-primary/40 fill-primary/20 blur-[1px]" 
              style={{ filter: 'drop-shadow(0 0 10px rgba(13,148,255,0.4))' }}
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

      {/* Animated Arrow Indicator */}
      {!isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { duration: 1 },
            y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
          }}
          className="relative z-20 mb-2 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-black/40 font-bold mb-1">Play Song</span>
          <ArrowDown size={18} className="text-primary" />
        </motion.div>
      )}

      {/* Top Floating Play Icon */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-20 mb-12"
      >
        <motion.button
          onClick={() => setIsPlaying(!isPlaying)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ y: [0, -8, 0] }}
          transition={{ 
            y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
            default: { duration: 0.5 }
          }}
          className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center glass border-white/80 shadow-2xl transition-all duration-700",
            isPlaying ? "bg-primary/20 text-primary animate-pulse" : "bg-white/95 text-black"
          )}
        >
          {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
        </motion.button>
        <div className="absolute -inset-4 bg-primary/10 blur-2xl rounded-full -z-10 animate-pulse" />
      </motion.div>

      {/* Main Image - PNG Optimized with Safe Spacing */}
      <div className="relative z-10 w-full max-w-lg p-12 overflow-visible flex justify-center items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            rotate: [-1, 1, -1],
            y: [-8, 8, -8]
          }}
          transition={{ 
            opacity: { duration: 1.5 },
            scale: { duration: 1.5 },
            rotate: { repeat: Infinity, duration: 8, ease: "easeInOut" },
            y: { repeat: Infinity, duration: 10, ease: "easeInOut" }
          }}
          className="relative w-full aspect-square"
          style={{ 
            filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.08))' 
          }}
        >
          {mainImage && (
            <Image
              src={mainImage}
              alt="Only You"
              fill
              className="object-contain"
              priority
            />
          )}
        </motion.div>
      </div>

      {/* Emotional Footer Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-8 text-center relative z-10"
      >
        <p className="font-body text-black/60 text-lg md:text-xl italic font-medium tracking-wide">
          "In every lifetime, it will always be you."
        </p>
      </motion.div>
    </div>
  );
}
