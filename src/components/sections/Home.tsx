"use client";

import React from 'react';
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

export default function HomeSection() {
  return (
    <div className="flex flex-col items-center max-w-6xl mx-auto px-4">
      <header className="mb-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.6, y: 0 }}
          transition={{ duration: 1.5 }}
          className="text-primary font-body uppercase tracking-[0.4em] text-xs mb-4"
        >
          A Romantic Serenade
        </motion.p>
        <motion.h1 
          initial={{ letterSpacing: '0.1em', opacity: 0 }}
          animate={{ letterSpacing: '0.4em', opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="font-headline text-5xl md:text-8xl text-black/80 neon-text-blue mb-6"
        >
          Rashmi Priya
        </motion.h1>
        <motion.div
          animate={{ width: ['0px', '200px', '0px'], opacity: [0, 0.4, 0] }}
          transition={{ repeat: Infinity, duration: 6 }}
          className="h-[1px] bg-primary mx-auto"
        />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-24 md:gap-x-12 relative w-full pt-12">
        {homeImages.map((img, idx) => {
          const rotationBase = idx % 2 === 0 ? idx * 1.5 : -idx * 1.5;
          const yOffsetBase = idx % 2 === 0 ? idx * 5 : -idx * 5;
          
          // Randomized wiggle parameters for natural feel
          const wiggleDuration = 4 + Math.random() * 4;
          const wiggleDelay = Math.random() * -5;
          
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
              animate={{
                rotate: [rotationBase - 1.5, rotationBase + 1.5, rotationBase - 1.5],
                y: [yOffsetBase - 4, yOffsetBase + 4, yOffsetBase - 4],
              }}
              transition={{
                rotate: { repeat: Infinity, duration: wiggleDuration, ease: "easeInOut", delay: wiggleDelay },
                y: { repeat: Infinity, duration: wiggleDuration + 1, ease: "easeInOut", delay: wiggleDelay },
                default: { duration: 1.2 }
              }}
              whileHover={{ 
                scale: 1.05, 
                rotate: 0, 
                zIndex: 20,
                filter: 'drop-shadow(0 0 30px rgba(13,148,255,0.4))'
              }}
              className="relative group cursor-pointer"
            >
              <div className="polaroid relative group-hover:shadow-[0_20px_60px_rgba(13,148,255,0.25)] transition-all duration-700">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
                  <Image
                    src={img.imageUrl}
                    alt={img.description}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    priority={idx < 3}
                  />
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
