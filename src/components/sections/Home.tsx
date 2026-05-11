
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
    <div className="flex flex-col items-center max-w-6xl mx-auto px-4 pb-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="glass relative px-8 py-10 md:px-16 md:py-14 rounded-[2.5rem] border-primary/10 shadow-xl mb-24 max-w-3xl w-full text-center overflow-hidden"
        style={{ transform: 'translate3d(0,0,0)' }}
      >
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

      {/* Scattered Polaroid Collage */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 w-full max-w-7xl">
        {homeImages.map((img, idx) => {
          // Randomized tilt and offset for scrapbook feel
          const rotation = idx % 2 === 0 ? (idx % 3 + 1) : -(idx % 3 + 1);
          const xOffset = idx % 3 === 0 ? 10 : (idx % 3 === 1 ? -10 : 0);
          
          return (
            <div key={img.id} className="mb-8 break-inside-avoid">
              <motion.div
                initial={{ opacity: 0, y: 30, rotate: rotation * 2, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, rotate: rotation, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ x: xOffset, transform: 'translate3d(0,0,0)', willChange: 'transform, opacity' }}
                className="relative group"
              >
                <div className="bg-white p-2 pb-8 shadow-lg border-[0.5px] border-black/5 rounded-none animate-wiggle" style={{ '--wiggle-rot': `${rotation}deg` } as any}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={img.imageUrl}
                      alt={img.description}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      priority={idx < 2}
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
          );
        })}
      </div>
    </div>
  );
}
