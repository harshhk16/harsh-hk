"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const heartImages = PlaceHolderImages.filter(img => img.id.startsWith('heart_'));

interface ExplosionHeart {
  id: number;
  size: number;
  angle: number;
  distance: number;
  delay: number;
}

export default function MyHeartSection({ isActive }: { isActive: boolean }) {
  const [phase, setPhase] = useState<'idle' | 'exploding' | 'revealed'>('idle');
  const [explosionHearts, setExplosionHearts] = useState<ExplosionHeart[]>([]);

  useEffect(() => {
    if (!isActive) {
      setPhase('idle');
      setExplosionHearts([]);
    }
  }, [isActive]);

  const triggerExplosion = () => {
    if (phase !== 'idle') return;
    
    setPhase('exploding');
    // GPU Optimized particle count
    const hearts = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      size: Math.random() * 20 + 10,
      angle: Math.random() * 360,
      distance: Math.random() * 450 + 100,
      delay: Math.random() * 0.2,
    }));
    setExplosionHearts(hearts);

    setTimeout(() => {
      setPhase('revealed');
    }, 1500);
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-x-hidden py-12">
      {(phase === 'exploding' || phase === 'revealed') && (
        <div className="hidden">
          <iframe 
            width="1" height="1" 
            src="https://www.youtube.com/embed/k42TDwXU5UE?autoplay=1" 
            allow="autoplay"
          ></iframe>
        </div>
      )}

      <AnimatePresence mode="wait">
        {phase === 'idle' && (
          <motion.div
            key="idle"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-12 cursor-pointer relative"
            onClick={triggerExplosion}
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
                className="text-primary relative z-10"
              >
                <Heart size={200} fill="currentColor" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <span className="font-headline text-white text-lg md:text-xl tracking-tighter">
                     Click Here Ji 💙
                   </span>
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute inset-0 border-2 border-primary/20 rounded-full"
              />
            </div>

            <div className="px-6 py-3 rounded-full glass border-white/60">
              <p className="font-body text-black text-sm font-bold tracking-wider italic">
                Aee click to karo pagal Aatam
              </p>
            </div>
          </motion.div>
        )}

        {phase === 'exploding' && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
             {explosionHearts.map((h) => {
               const rad = (h.angle * Math.PI) / 180;
               return (
                 <motion.div
                   key={h.id}
                   initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                   animate={{ 
                     x: Math.cos(rad) * h.distance, 
                     y: Math.sin(rad) * h.distance,
                     scale: [0, 1.2, 0],
                     opacity: [1, 0]
                   }}
                   transition={{ 
                     duration: 1, 
                     delay: h.delay, 
                     ease: "easeOut" 
                   }}
                   style={{ willChange: 'transform' }}
                   className="absolute text-primary"
                 >
                   <Heart size={h.size} fill="currentColor" />
                 </motion.div>
               );
             })}
          </div>
        )}

        {phase === 'revealed' && (
          <motion.div
            key="revealed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex flex-col items-center"
          >
            <header className="mb-16 text-center">
              <h2 className="font-headline text-4xl md:text-6xl text-black/80 neon-text-blue mb-4">
                My Heart Beats For You
              </h2>
              <div className="h-[1px] w-32 bg-primary/20 mx-auto" />
            </header>

            <div className="columns-1 md:columns-3 lg:columns-4 gap-6 w-full max-w-7xl px-4">
              {heartImages.map((img, idx) => (
                <div key={img.id} className="mb-10 break-inside-avoid overflow-visible">
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6 }}
                    className="polaroid relative"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      <Image
                        src={img.imageUrl}
                        alt={img.description}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 25vw"
                        loading="lazy"
                      />
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}