
"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const heartImages = PlaceHolderImages.filter(img => img.id.startsWith('heart_'));

interface HeartAnimationConfig {
  wiggleDuration: number;
  wiggleDelay: number;
}

interface ExplosionHeart {
  id: number;
  size: number;
  angle: number;
  distance: number;
  delay: number;
  duration: number;
}

export default function MyHeartSection({ isActive }: { isActive: boolean }) {
  const [phase, setPhase] = useState<'idle' | 'exploding' | 'revealed'>('idle');
  const [explosionHearts, setExplosionHearts] = useState<ExplosionHeart[]>([]);
  const [imageConfigs, setImageConfigs] = useState<HeartAnimationConfig[]>([]);

  useEffect(() => {
    if (!isActive) {
      setPhase('idle');
      setExplosionHearts([]);
    }
  }, [isActive]);

  useEffect(() => {
    if (phase === 'revealed') {
      const newConfigs = heartImages.map(() => ({
        wiggleDuration: 5 + Math.random() * 5,
        wiggleDelay: Math.random() * -10,
      }));
      setImageConfigs(newConfigs);
    }
  }, [phase]);

  const triggerExplosion = () => {
    if (phase !== 'idle') return;
    
    setPhase('exploding');
    const hearts = Array.from({ length: 160 }).map((_, i) => ({
      id: i,
      size: Math.random() * 30 + 10,
      angle: Math.random() * 360,
      distance: Math.random() * 800 + 200,
      delay: Math.random() * 0.5,
      duration: Math.random() * 2 + 1,
    }));
    setExplosionHearts(hearts);

    setTimeout(() => {
      setPhase('revealed');
    }, 2500);
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-x-hidden py-12">
      {/* Cinematic Audio Trigger */}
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
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0, filter: 'blur(20px)' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-12 cursor-pointer relative"
            onClick={triggerExplosion}
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.15, 1],
                  filter: [
                    'drop-shadow(0 0 20px rgba(13,148,255,0.3))', 
                    'drop-shadow(0 0 60px rgba(13,148,255,0.7))', 
                    'drop-shadow(0 0 20px rgba(13,148,255,0.3))'
                  ]
                }}
                transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
                className="text-primary relative z-10"
              >
                <Heart size={240} fill="currentColor" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <span className="font-headline text-white text-xl md:text-2xl tracking-tighter drop-shadow-md">
                     Click Here Ji 💙
                   </span>
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute inset-0 border-2 border-primary/40 rounded-full"
              />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="px-8 py-4 rounded-full glass border-white/60 shadow-xl"
            >
              <p className="font-body text-black text-sm md:text-base font-bold tracking-wider italic">
                Aee click to karo pagal Aatam
              </p>
            </motion.div>
          </motion.div>
        )}

        {phase === 'exploding' && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
             <motion.div 
               initial={{ scale: 0, opacity: 1 }}
               animate={{ scale: 4, opacity: 0 }}
               transition={{ duration: 1 }}
               className="absolute w-40 h-40 rounded-full bg-primary/20 blur-[100px]"
             />
             {explosionHearts.map((h) => {
               const rad = (h.angle * Math.PI) / 180;
               return (
                 <motion.div
                   key={h.id}
                   initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                   animate={{ 
                     x: Math.cos(rad) * h.distance, 
                     y: Math.sin(rad) * h.distance,
                     scale: [0, 1, 0.5],
                     opacity: [1, 1, 0],
                     rotate: h.angle * 2
                   }}
                   transition={{ 
                     duration: h.duration, 
                     delay: h.delay, 
                     ease: "easeOut" 
                   }}
                   className="absolute text-primary"
                 >
                   <Heart size={h.size} fill="currentColor" className="blur-[1px] opacity-80" />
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
            transition={{ duration: 1.5 }}
            className="w-full flex flex-col items-center"
          >
            <header className="mb-20 text-center">
              <motion.h2 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="font-headline text-4xl md:text-6xl text-black/80 neon-text-blue mb-4"
              >
                My Heart Beats For You
              </motion.h2>
              <div className="h-[1px] w-48 bg-primary/30 mx-auto" />
            </header>

            <div className="columns-1 md:columns-3 lg:columns-4 gap-8 w-full max-w-7xl px-6 overflow-visible">
              {heartImages.map((img, idx) => {
                const directions = [
                  { x: -150, y: 0, rotate: -25 },
                  { x: 150, y: 0, rotate: 25 },
                  { x: 0, y: 150, rotate: 0 },
                ];
                const entry = directions[idx % directions.length];
                const config = imageConfigs[idx];

                return (
                  <div key={img.id} className="mb-12 break-inside-avoid p-4 overflow-visible">
                    <motion.div
                      initial={{ 
                        opacity: 0, 
                        x: entry.x, 
                        y: entry.y, 
                        rotate: entry.rotate,
                        filter: 'blur(30px) brightness(1.3)' 
                      }}
                      whileInView={{ 
                        opacity: 1, 
                        x: 0, 
                        y: 0, 
                        rotate: 0,
                        filter: 'blur(0px) brightness(1)' 
                      }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ 
                        duration: 2.2, 
                        ease: [0.22, 1, 0.36, 1],
                        delay: (idx % 3) * 0.15 
                      }}
                    >
                      <motion.div
                        animate={config ? {
                          rotate: [-1.8, 1.8, -1.8],
                          y: [-10, 10, -10],
                        } : {}}
                        transition={config ? {
                          repeat: Infinity,
                          duration: config.wiggleDuration,
                          ease: "easeInOut",
                          delay: config.wiggleDelay
                        } : {}}
                        whileHover={{ 
                          scale: 1.05, 
                          rotate: 0,
                          filter: 'drop-shadow(0 0 30px rgba(13,148,255,0.4))'
                        }}
                        className="polaroid relative group overflow-visible cursor-pointer"
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.4rem]">
                          <Image
                            src={img.imageUrl}
                            alt={img.description}
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
