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

interface ImageAnimationConfig {
  wiggleDuration: number;
  wiggleDelay: number;
}

export default function HomeSection() {
  const [particles, setParticles] = useState<ParticleConfig[]>([]);
  const [imageConfigs, setImageConfigs] = useState<ImageAnimationConfig[]>([]);

  useEffect(() => {
    // Generate particles on mount to avoid hydration mismatch
    const newParticles = [...Array(6)].map((_, i) => ({
      xRange: [Math.random() * 400, Math.random() * 400],
      yRange: [Math.random() * 200, Math.random() * 200],
      duration: 4 + Math.random() * 4,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: i * 0.5
    }));
    setParticles(newParticles);

    const newImageConfigs = homeImages.map(() => ({
      wiggleDuration: 4 + Math.random() * 4,
      wiggleDelay: Math.random() * -5,
    }));
    setImageConfigs(newImageConfigs);
  }, []);

  return (
    <div className="flex flex-col items-center max-w-6xl mx-auto px-4 pb-20">
      {/* Premium Floating Glassmorphism Text Box */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ 
          opacity: 1, 
          y: [0, -8, 0],
          rotate: [0, 0.5, 0, -0.5, 0]
        }}
        transition={{ 
          opacity: { duration: 1.5, ease: "easeOut" },
          y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
          rotate: { repeat: Infinity, duration: 8, ease: "easeInOut" }
        }}
        className="glass relative px-8 py-10 md:px-16 md:py-14 rounded-[3rem] border-primary/20 shadow-2xl mb-24 max-w-3xl w-full text-center overflow-hidden group"
      >
        {/* Cinematic Glow Border */}
        <div className="absolute inset-0 border border-primary/10 rounded-[3rem] pointer-events-none group-hover:border-primary/30 transition-colors duration-1000 shadow-[inset_0_0_30px_rgba(13,148,255,0.05)]" />
        
        {/* Floating Particles Around Text */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {particles.map((p, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full"
              animate={{
                x: p.xRange,
                y: p.yRange,
                opacity: [0, 0.5, 0],
                scale: [0, 1.5, 0]
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: "easeInOut",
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
            initial={{ opacity: 0, scale: 0.9, letterSpacing: '0.05em' }}
            animate={{ opacity: 1, scale: 1, letterSpacing: '0.1em' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="font-headline text-5xl md:text-8xl text-black mb-6 drop-shadow-[0_0_20px_rgba(13,148,255,0.3)] font-bold"
          >
            Rashmi Priya
          </motion.h1>
          
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1.2, ease: "circOut" }}
            className="h-[1px] w-32 bg-gradient-to-r from-transparent via-primary/40 to-transparent mx-auto mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
            className="font-body text-black/70 text-lg md:text-2xl italic tracking-wide font-medium leading-relaxed"
          >
            "You are the peace my heart was always searching for"
          </motion.p>
        </div>
      </motion.div>

      {/* Images Grid with Soft Wiggle */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-24 md:gap-x-12 relative w-full pt-12">
        {homeImages.map((img, idx) => {
          const rotationBase = idx % 2 === 0 ? idx * 1.5 : -idx * 1.5;
          const yOffsetBase = idx % 2 === 0 ? idx * 5 : -idx * 5;
          
          const config = imageConfigs[idx];
          
          return (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ 
                opacity: 1, 
                y: yOffsetBase,
                rotate: rotationBase,
              }}
              viewport={{ once: true }}
              animate={config ? {
                rotate: [rotationBase - 1.5, rotationBase + 1.5, rotationBase - 1.5],
                y: [yOffsetBase - 4, yOffsetBase + 4, yOffsetBase - 4],
              } : {}}
              transition={config ? {
                rotate: { repeat: Infinity, duration: config.wiggleDuration, ease: "easeInOut", delay: config.wiggleDelay },
                y: { repeat: Infinity, duration: config.wiggleDuration + 1, ease: "easeInOut", delay: config.wiggleDelay },
                default: { duration: 1.2 }
              } : { duration: 1.2 }}
              whileHover={{ 
                scale: 1.08, 
                rotate: 0, 
                zIndex: 20,
              }}
              className="relative group cursor-pointer"
            >
              <div className="polaroid relative group-hover:shadow-[0_30px_60px_rgba(13,148,255,0.25)] transition-all duration-700 border border-primary/5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
                  <Image
                    src={img.imageUrl}
                    alt={img.description}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    priority={idx < 3}
                  />
                  {/* Subtle hover aura overlay */}
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                </div>
                <div className="mt-6 text-center">
                  <p className="font-body text-black/40 text-xs md:text-sm tracking-widest uppercase italic">
                    {captions[idx % captions.length]}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}