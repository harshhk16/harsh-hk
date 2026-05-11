"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

const homeImages = PlaceHolderImages.filter(img => img.id.startsWith('home_'));
const captions = [
  "You are my peace",
  "Forever starts with you",
  "My favorite feeling",
  "Magical moments",
  "You are my universe",
  "Soul found home",
  "Love lives here"
];

interface ParticleConfig {
  xRange: number[];
  yRange: number[];
  duration: number;
  left: string;
  top: string;
  delay: number;
}

export default function HomeSection() {
  const [particles, setParticles] = useState<ParticleConfig[]>([]);

  useEffect(() => {
    // Reduced particles for mobile
    const newParticles = [...Array(4)].map((_, i) => ({
      xRange: [Math.random() * 200, Math.random() * 200],
      yRange: [Math.random() * 100, Math.random() * 100],
      duration: 6 + Math.random() * 6,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: i * 1
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="flex flex-col items-center max-w-6xl mx-auto px-4 pb-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="glass relative px-8 py-10 md:px-16 md:py-14 rounded-[2.5rem] border-primary/10 shadow-xl mb-24 max-w-3xl w-full text-center overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {particles.map((p, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/20 rounded-full"
              animate={{
                x: p.xRange,
                y: p.yRange,
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: "linear",
                delay: p.delay
              }}
              style={{
                left: p.left,
                top: p.top,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="font-headline text-5xl md:text-8xl text-black mb-6 font-bold"
          >
            Rashmi Priya
          </motion.h1>
          
          <div className="h-[1px] w-24 bg-primary/20 mx-auto mb-8" />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-body text-black/60 text-lg md:text-2xl italic tracking-wide font-medium leading-relaxed"
          >
            "You are the peace my heart was always searching for"
          </motion.p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-16 md:gap-x-12 relative w-full pt-12 overflow-visible">
        {homeImages.map((img, idx) => (
          <div key={img.id} className="p-4 overflow-visible">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative group cursor-pointer"
            >
              <div className="polaroid relative">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={img.imageUrl}
                    alt={img.description}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority={idx < 3}
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-body text-black/40 text-[10px] md:text-xs tracking-widest uppercase italic">
                    {captions[idx % captions.length]}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}