"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const heartImages = PlaceHolderImages.filter(img => img.id.startsWith('heart_'));

export default function MyHeartSection({ isActive }: { isActive: boolean }) {
  const [phase, setPhase] = useState<'idle' | 'exploding' | 'revealed'>('idle');
  const [explosionHearts, setExplosionHearts] = useState<{ id: number, x: number, y: number, size: number, angle: number }[]>([]);

  useEffect(() => {
    if (!isActive) {
      setPhase('idle');
      setExplosionHearts([]);
    }
  }, [isActive]);

  const triggerExplosion = () => {
    if (phase !== 'idle') return;
    
    setPhase('exploding');
    // Generate burst particles
    const hearts = Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      x: 0,
      y: 0,
      size: Math.random() * 40 + 10,
      angle: Math.random() * 360,
    }));
    setExplosionHearts(hearts);

    // After 3 seconds, reveal content
    setTimeout(() => {
      setPhase('revealed');
    }, 3000);
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden py-12">
      {/* Audio Trigger - Starts as soon as click happens (exploding phase) */}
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
            exit={{ scale: 0.5, opacity: 0 }}
            className="flex flex-col items-center gap-12 cursor-pointer relative"
            onClick={triggerExplosion}
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.15, 1],
                  filter: ['drop-shadow(0 0 20px rgba(13,148,255,0.3))', 'drop-shadow(0 0 60px rgba(13,148,255,0.7))', 'drop-shadow(0 0 20px rgba(13,148,255,0.3))']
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
              
              {/* Spiritual Auras */}
              <motion.div 
                animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute inset-0 border-2 border-primary/40 rounded-full"
              />
              <motion.div 
                animate={{ scale: [1, 4], opacity: [0.2, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, delay: 0.2 }}
                className="absolute inset-0 border-2 border-primary/20 rounded-full"
              />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="px-6 py-3 rounded-full glass border-white/60 shadow-xl"
            >
              <p className="font-body text-black text-sm md:text-base font-bold tracking-wider italic">
                Aee click to karo pagal Aatam
              </p>
            </motion.div>
          </motion.div>
        )}

        {phase === 'exploding' && (
          <motion.div
            key="exploding"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center pointer-events-none"
          >
            {/* The Massive Burst */}
            {explosionHearts.map((h) => (
              <motion.div
                key={h.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{ 
                  x: Math.cos(h.angle) * 1000, 
                  y: Math.sin(h.angle) * 1000 - 500,
                  scale: [0, 2, 0.5],
                  opacity: [1, 1, 0]
                }}
                transition={{ duration: 3, ease: "easeOut" }}
                className="absolute text-primary"
              >
                <Heart size={h.size} fill="currentColor" className="blur-[0.5px]" />
              </motion.div>
            ))}
            
            {/* Central Glow Particle Burst */}
            <motion.div 
              animate={{ scale: [0, 30], opacity: [0.8, 0] }}
              transition={{ duration: 2 }}
              className="w-20 h-20 bg-primary/30 rounded-full blur-[100px]"
            />
            
            {/* Heartbeat Pulse Ring */}
            <motion.div
              initial={{ scale: 0, opacity: 1, borderWidth: 10 }}
              animate={{ scale: 8, opacity: 0, borderWidth: 0 }}
              transition={{ duration: 1, repeat: 2 }}
              className="absolute w-40 h-40 border-primary rounded-full"
            />
          </motion.div>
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

            <div className="columns-1 md:columns-3 lg:columns-4 gap-8 w-full max-w-7xl px-6">
              {heartImages.map((img, idx) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, y: 60, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: idx * 0.1, duration: 0.8 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="mb-8 break-inside-avoid"
                >
                  <div className="polaroid relative group overflow-hidden">
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      <Image
                        src={img.imageUrl}
                        alt={img.description}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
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
