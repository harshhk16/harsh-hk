
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

// For Sukoon, we use the global background image as a repeating spiritual motif
const sukoonImages = [
  PlaceHolderImages.find(img => img.id === 'global_background')?.imageUrl || '',
  PlaceHolderImages.find(img => img.id === 'global_background')?.imageUrl || '',
  PlaceHolderImages.find(img => img.id === 'global_background')?.imageUrl || '',
  PlaceHolderImages.find(img => img.id === 'global_background')?.imageUrl || '',
  PlaceHolderImages.find(img => img.id === 'global_background')?.imageUrl || '',
  PlaceHolderImages.find(img => img.id === 'global_background')?.imageUrl || '',
];

export default function SukoonSection() {
  return (
    <div className="flex flex-col items-center max-w-7xl mx-auto px-4">
      <header className="mb-24 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="font-headline text-5xl md:text-8xl text-white tracking-[0.2em] uppercase neon-text-blue"
        >
          Sukoon
        </motion.h2>
        <p className="mt-4 font-body text-secondary text-lg tracking-widest uppercase">Spiritual Serenity</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 w-full px-4">
        {sukoonImages.map((src, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ delay: idx * 0.2, duration: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            className="relative group h-[400px] rounded-2xl overflow-hidden border-2 border-primary/20 hover:border-primary/60 transition-colors shadow-2xl"
          >
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Image
              src={src}
              alt="Spiritual Aura"
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700">
               <motion.div 
                 animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }}
                 transition={{ repeat: Infinity, duration: 3 }}
                 className="w-48 h-48 bg-primary/20 blur-3xl rounded-full"
               />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Smoke/Fog Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>
    </div>
  );
}
