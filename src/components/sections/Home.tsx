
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
  "Every moment feels magical with you",
  "You are my universe",
  "My soul found home in you",
  "Love lives here"
];

export default function HomeSection() {
  return (
    <div className="flex flex-col items-center max-w-6xl mx-auto px-4">
      <header className="mb-20 text-center">
        <motion.h1 
          initial={{ letterSpacing: '0.1em', opacity: 0 }}
          animate={{ letterSpacing: '0.3em', opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="font-headline text-5xl md:text-8xl text-white neon-text-blue mb-4"
        >
          Rashmi Priya
        </motion.h1>
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="h-[1px] w-32 md:w-64 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"
        />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-24 md:gap-12 relative w-full pt-20">
        {homeImages.map((img, idx) => {
          const rotation = idx % 2 === 0 ? idx * 2 : -idx * 2;
          const yOffset = idx % 3 === 0 ? 0 : idx * 20;
          
          return (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 50, rotate: 0 }}
              whileInView={{ opacity: 1, y: yOffset, rotate: rotation }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
              className="relative group"
            >
              <div className="polaroid relative overflow-hidden group-hover:shadow-[0_0_30px_rgba(13,68,250,0.4)] transition-all">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-8 bg-white/40 blur-[2px] -rotate-3 z-10" />
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={img.imageUrl}
                    alt={img.description}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-body text-black/80 text-sm md:text-base italic">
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
