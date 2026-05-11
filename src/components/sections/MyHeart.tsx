"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const heartImages = heartImagesList();

function heartImagesList() {
  return PlaceHolderImages.filter(img => img.id.startsWith('heart_'));
}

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
    const hearts = Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      size: Math.random() * 24 + 8,
      angle: Math.random() * 360,
      distance: Math.random() * 600 + 200,
      delay: Math.random() * 0.2,
    }));
    setExplosionHearts(hearts);
    setTimeout(() => setPhase('revealed'), 1000);
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-center py-12">
      {/* Local hearts removed as they are now handled by page.tsx with 'ultra' density */}

      {isActive && (phase === 'exploding' || phase === 'revealed') && (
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
            exit={{ scale: 0.8, opacity: 0 }}
            className="flex flex-col items-center gap-12 cursor-pointer relative"
            onClick={triggerExplosion}
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
                className="text-primary relative z-10"
              >
                <Heart size={220} fill="currentColor" className="drop-shadow-[0_0_20px_rgba(13,148,255,0.4)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <span className="font-headline text-white text-xl tracking-tighter font-bold drop-shadow-md">Click Ji 💙</span>
                </div>
              </motion.div>
              <motion.div 
                animate={{ scale: [1, 2], opacity: [0.4, 0] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
                className="absolute inset-0 border-4 border-primary/20 rounded-full"
              />
            </div>
            <div className="px-8 py-3 rounded-full glass border-white/80 shadow-lg">
              <p className="font-body text-black text-sm font-bold tracking-widest italic uppercase">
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
                     scale: [0, 1.5, 0],
                     opacity: [1, 0]
                   }}
                   transition={{ duration: 1.2, delay: h.delay, ease: "easeOut" }}
                   className="absolute text-primary"
                   style={{ transform: 'translate3d(0,0,0)' }}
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
            className="w-full flex flex-col items-center max-w-7xl mx-auto px-4"
          >
            <header className="mb-16 text-center">
              <h2 className="font-headline text-5xl md:text-8xl text-black font-bold tracking-tight mb-4">
                My Heart Beats
              </h2>
              <div className="h-[1.5px] w-24 bg-primary/30 mx-auto" />
            </header>

            <div className="relative w-full flex flex-col gap-12 items-center">
              {heartImages.map((img, idx) => {
                const rotation = idx % 2 === 0 ? (Math.random() * 5 + 3) : -(Math.random() * 5 + 3);

                return (
                  <motion.div
                    key={img.id}
                    initial={{ opacity: 0, y: 50, rotate: rotation * 1.5 }}
                    whileInView={{ opacity: 1, y: 0, rotate: rotation }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative bg-white p-2 pb-14 shadow-2xl border-[0.5px] border-black/5 rounded-none animate-wiggle w-full max-w-[90%] sm:max-w-[400px]"
                    style={{ 
                      '--wiggle-rot': `${rotation}deg`,
                      transform: 'translate3d(0,0,0)',
                      willChange: 'transform, opacity'
                    } as any}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-50">
                      <Image
                        src={img.imageUrl}
                        alt={img.description}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}