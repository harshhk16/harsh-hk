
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
        className="glass relative px-8 py-10 md:px-16 md:py-14 rounded-[2.5rem] border-primary/10 shadow-xl mb-24 max-w-3xl w-full text-center overflow-hidden"
      >
        <div className="relative z-10">
          <motion.h1 className="font-headline text-5xl md:text-8xl text-black mb-6 font-bold">
            Rashmi Priya
          </motion.h1>
          <div className="h-[1px] w-24 bg-primary/20 mx-auto mb-8" />
          <motion.p className="font-body text-black/60 text-lg md:text-2xl italic tracking-wide font-medium">
            "You are the peace my heart was always searching for"
          </motion.p>
        </div>
      </motion.div>

      {/* Scattered Polaroid Collage */}
      <div className="relative w-full flex flex-col gap-12 sm:gap-4 items-center sm:block sm:columns-2 lg:columns-3">
        {homeImages.map((img, idx) => {
          const rotation = idx % 2 === 0 ? (idx % 3 + 2) : -(idx % 3 + 2);
          const xOffset = idx % 2 === 0 ? 10 : -10;
          const entryDir = idx % 3 === 0 ? -40 : (idx % 3 === 1 ? 40 : 0);
          const entryY = idx % 3 === 2 ? 40 : 0;

          return (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, x: entryDir, y: entryY, rotate: rotation * 2 }}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: rotation }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="mb-12 break-inside-avoid relative group"
              style={{ transform: 'translate3d(0,0,0)', willChange: 'transform, opacity' }}
            >
              <div className="bg-white p-1.5 pb-10 shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-[0.5px] border-black/5 rounded-none animate-wiggle" style={{ '--wiggle-rot': `${rotation}deg` } as any}>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-50">
                  <Image
                    src={img.imageUrl}
                    alt={img.description}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority={idx < 2}
                    loading={idx < 2 ? "eager" : "lazy"}
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-body text-black/40 text-[10px] tracking-[0.2em] uppercase italic">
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
