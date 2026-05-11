"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

const globalBg = PlaceHolderImages.find(img => img.id === 'global_background')?.imageUrl;
const sukoonImages = globalBg ? Array(6).fill(globalBg) : [];

export default function SukoonSection() {
  return (
    <div className="flex flex-col items-center max-w-7xl mx-auto px-4">
      <header className="mb-24 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          className="text-primary uppercase tracking-[0.5em] text-xs mb-4"
        >
          Inner Peace
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="font-headline text-5xl md:text-8xl text-black/80 tracking-[0.3em] uppercase neon-text-blue"
        >
          Sukoon
        </motion.h2>
        <div className="mt-8 h-[1px] w-64 bg-gradient-to-r from-transparent via-primary/40 to-transparent mx-auto" />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 w-full px-4">
        {sukoonImages.map((src, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15, duration: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="relative group h-[450px] rounded-3xl overflow-hidden glass hover:shadow-2xl transition-all duration-500"
          >
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <Image
              src={src}
              alt="Spiritual Serenity"
              fill
              className="object-cover opacity-80 grayscale-[0.2] group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-1000">
               <div className="w-32 h-32 bg-primary/10 blur-[80px] rounded-full animate-pulse" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}