"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

const homeImages = PlaceHolderImages.filter(img => img.id.startsWith('home_'));
const captions = [
  "You are my peace", "Forever starts with you", "My favorite feeling",
  "Magical moments", "You are my universe", "Soul found home", "Love lives here"
];

export default function HomeSection() {
  return (
    <div className="flex flex-col items-center max-w-6xl mx-auto px-4 pb-40">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="glass relative px-6 py-10 md:px-16 md:py-14 rounded-[2.5rem] border-primary/10 shadow-xl mb-16 max-w-3xl w-full text-center overflow-hidden"
      >
        <div className="relative z-10">
          <motion.h1 className="font-headline text-5xl md:text-8xl text-black mb-4 font-bold">
            Rashmi Priya
          </motion.h1>
          <div className="h-[1px] w-20 bg-primary/20 mx-auto mb-6" />
          <motion.p className="font-body text-black/60 text-lg md:text-2xl italic tracking-wide font-medium leading-relaxed">
            "You are the peace my heart was always searching for"
          </motion.p>
        </div>
      </motion.div>

      {/* Scattern Polaroid Collage - Optimized for Mobile Scale */}
      <div className="relative w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {homeImages.map((img, idx) => {
          const rotation = idx % 2 === 0 ? (idx % 3 + 3) : -(idx % 3 + 3);

          return (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30, rotate: rotation * 1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: rotation }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative group w-full"
              style={{ transform: 'translate3d(0,0,0)', willChange: 'transform, opacity' }}
            >
              <div 
                className="bg-white p-2 pb-12 shadow-[0_12px_40px_rgba(0,0,0,0.12)] border-[0.5px] border-black/5 rounded-none animate-wiggle" 
                style={{ '--wiggle-rot': `${rotation}deg` } as any}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-50">
                  <Image
                    src={img.imageUrl}
                    alt={img.description}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority={idx < 2}
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-body text-black/40 text-[11px] tracking-[0.25em] uppercase italic font-bold">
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