
"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const heartImages = PlaceHolderImages.filter(img => img.id.startsWith('heart_'));

export default function MyHeartSection({ isActive }: { isActive: boolean }) {
  const [exploded, setExploded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setExploded(false);
      setIsPlaying(false);
    }
  }, [isActive]);

  const handleClick = () => {
    setExploded(true);
    setIsPlaying(true);
  };

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden py-12">
      <AnimatePresence>
        {!exploded ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 5, opacity: 0, filter: 'blur(20px)' }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col items-center gap-12 cursor-pointer group"
            onClick={handleClick}
          >
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                className="text-primary relative z-10"
              >
                <Heart size={180} fill="currentColor" className="drop-shadow-[0_0_50px_#0D44FA]" />
              </motion.div>
              {/* Aura Rings */}
              <motion.div 
                animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 border-2 border-primary rounded-full"
              />
              <motion.div 
                animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
                className="absolute inset-0 border-2 border-primary/50 rounded-full"
              />
            </div>
            <motion.p
              animate={{ opacity: [0.6, 1, 0.6], y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="font-headline text-3xl text-white tracking-widest uppercase"
            >
              Click My Heart
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex flex-col items-center"
          >
            {/* Background Audio Hidden Iframe for Youtube Shorts simulated behavior */}
            {isPlaying && (
              <div className="hidden">
                <iframe 
                  width="1" height="1" 
                  src="https://www.youtube.com/embed/k42TDwXU5UE?autoplay=1" 
                  allow="autoplay"
                ></iframe>
              </div>
            )}
            
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="font-headline text-4xl md:text-6xl text-white neon-text-blue mb-16 text-center"
            >
              My Heart Beats For You
            </motion.h2>

            <div className="columns-1 md:columns-3 lg:columns-4 gap-6 w-full max-w-7xl px-4">
              {heartImages.map((img, idx) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, y: 100, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: idx * 0.15, duration: 0.8, ease: "easeOut" }}
                  whileHover={{ scale: 1.05 }}
                  className="mb-6 break-inside-avoid"
                >
                  <div className="polaroid relative overflow-hidden group">
                    <div className="relative aspect-[4/5] w-full">
                      <Image
                        src={img.imageUrl}
                        alt={img.description}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
