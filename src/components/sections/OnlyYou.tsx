
"use client";

import React, { useState, useEffect, memo } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { Play, Pause, Heart, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function OnlyYouSection({ isActive }: { isActive: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [localHearts, setLocalHearts] = useState<{ id: number; x: number; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    if (!isActive) {
      setIsPlaying(false);
      setLocalHearts([]);
      return;
    }

    // Optimized particle count for local heart animations
    const hearts = Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 10 + 6,
      duration: Math.random() * 8 + 12,
      delay: Math.random() * -20,
    }));
    setLocalHearts(hearts);
    
    return () => {
      setIsPlaying(false);
      setLocalHearts([]);
    };
  }, [isActive]);

  const mainImage = PlaceHolderImages.find(img => img.id === 'only_you_main')?.imageUrl;

  return (
    <div className="relative min-h-[90vh] flex flex-col items-center py-8 px-4 overflow-hidden">
      {/* Optimized Local Hearts */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {localHearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: '110vh', opacity: 0 }}
            animate={{ 
              y: '-20vh', 
              opacity: [0, 0.4, 0],
            }}
            transition={{ 
              duration: h.duration, 
              repeat: Infinity, 
              delay: h.delay,
              ease: "linear"
            }}
            className="absolute"
            style={{ 
              left: `${h.x}%`,
              willChange: 'transform'
            }}
          >
            <Heart size={h.size} className="text-primary/30 fill-primary/10" />
          </motion.div>
        ))}
      </div>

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
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { duration: 1 },
            y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
          }}
          className="relative z-20 mb-6 flex flex-col items-center"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-primary/70 font-bold mb-2">Play Our Song</span>
          <ArrowDown size={32} className="text-primary/60" />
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
            "w-24 h-24 rounded-full flex items-center justify-center glass border-white transition-colors duration-500",
            isPlaying ? "text-primary" : "text-black"
          )}
        >
          {isPlaying ? (
            <Pause size={40} fill="currentColor" />
          ) : (
            <Play size={40} fill="currentColor" className="ml-1" />
          )}
        </motion.button>
      </motion.div>

      <div className="relative z-10 w-full max-w-3xl px-4 py-4 overflow-visible flex justify-center items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1.1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ willChange: 'transform, opacity' }}
          className="relative w-full aspect-square max-w-[650px] md:max-w-[800px]"
        >
          {mainImage && (
            <Image
              src={mainImage}
              alt=""
              fill
              className="object-contain"
              priority
              sizes="(max-width: 768px) 100vw, 800px"
            />
          )}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-12 text-center relative z-10"
      >
        <p className="font-body text-black/60 text-xl md:text-3xl italic font-medium tracking-wide leading-relaxed">
          "In every lifetime, it will always be you."
        </p>
      </motion.div>
    </div>
  );
}
