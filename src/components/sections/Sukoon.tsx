"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';

const images = [
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495705/AdobeStock_1640653906_g5qlpp.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495708/AdobeStock_1560576893_eqpxgg.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495702/AdobeStock_1296039578_zzkazm.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495709/AdobeStock_1879634673_ft91f1.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495707/AdobeStock_1423460327_ljfo2e.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495703/AdobeStock_1423459798_ztdhtx.jpg"
];

export default function SukoonSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => setIsPlaying(false);
  }, []);

  return (
    <div className="flex flex-col items-center max-w-6xl mx-auto px-4 pb-32">
      {/* Hidden Audio Player */}
      {isPlaying && (
        <div className="hidden">
          <iframe 
            width="1" height="1" 
            src="https://www.youtube.com/embed/M7Jdl_v2b-Y?autoplay=1" 
            allow="autoplay"
          ></iframe>
        </div>
      )}

      {/* Music Play Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed top-24 right-6 z-[40]"
      >
        <motion.button
          onClick={() => setIsPlaying(!isPlaying)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{ y: [0, -8, 0] }}
          transition={{ y: { repeat: Infinity, duration: 4, ease: "easeInOut" } }}
          className={cn(
            "w-14 h-14 rounded-full flex items-center justify-center glass border-white/60 shadow-xl transition-all duration-500",
            isPlaying ? "bg-primary/20 text-primary" : "bg-white/90 text-black"
          )}
        >
          {isPlaying ? (
            <div className="relative">
               <Pause size={24} fill="currentColor" />
               <motion.div 
                 animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                 transition={{ repeat: Infinity, duration: 1 }}
                 className="absolute inset-0 bg-primary/30 rounded-full -z-10"
               />
            </div>
          ) : (
            <Play size={24} fill="currentColor" className="ml-1" />
          )}
        </motion.button>
      </motion.div>

      {/* Top Glassmorphism Box */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ 
          opacity: 1, 
          y: [0, -10, 0],
          rotate: [0, 0.5, 0, -0.5, 0]
        }}
        transition={{ 
          opacity: { duration: 1.5 },
          y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
          rotate: { repeat: Infinity, duration: 8, ease: "easeInOut" }
        }}
        className="glass relative px-12 py-8 rounded-[2.5rem] border-primary/20 shadow-2xl mb-16 text-center max-w-sm w-full"
      >
        <div className="relative z-10">
          <h2 className="font-headline text-4xl md:text-5xl text-black font-bold tracking-tight drop-shadow-[0_0_15px_rgba(13,148,255,0.2)]">
            Maa Kali
          </h2>
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-[10px] text-primary uppercase tracking-[0.4em] mt-3 font-bold"
          >
            Divine Serenity
          </motion.div>
        </div>
        <div className="absolute inset-0 bg-primary/5 rounded-[2.5rem] blur-xl -z-10" />
      </motion.div>

      {/* Divine Gallery Layout - Mobile Optimized */}
      <div className="w-full space-y-8 md:space-y-12">
        
        {/* IMAGE 1 - Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          animate={{ y: [0, -10, 0] }}
          transition={{ 
            y: { repeat: Infinity, duration: 7, ease: "easeInOut" },
            default: { duration: 1.2 }
          }}
          className="relative aspect-[16/9] w-full group overflow-hidden rounded-[2rem] border-4 border-white shadow-xl shadow-primary/5"
        >
          <Image
            src={images[0]}
            alt="Divine Maa Kali"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(13,148,255,0.05)] pointer-events-none" />
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        </motion.div>

        {/* IMAGE 2 + IMAGE 3 - Side by Side on Mobile */}
        <div className="grid grid-cols-2 gap-4 md:gap-8">
          {[images[1], images[2]].map((src, idx) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, x: idx === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              animate={{ y: [0, idx % 2 === 0 ? 8 : -8, 0] }}
              transition={{ 
                y: { repeat: Infinity, duration: 6 + idx, ease: "easeInOut" },
                default: { duration: 1.2 }
              }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="relative aspect-square rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border-2 md:border-4 border-white shadow-lg group"
            >
              <Image
                src={src}
                alt={`Spiritual Image ${idx + 2}`}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* IMAGE 4 + IMAGE 5 - Side by Side on Mobile */}
        <div className="grid grid-cols-2 gap-4 md:gap-8">
          {[images[3], images[4]].map((src, idx) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              animate={{ y: [0, idx % 2 === 0 ? -8 : 8, 0] }}
              transition={{ 
                y: { repeat: Infinity, duration: 5 + idx, ease: "easeInOut" },
                default: { duration: 1.2 }
              }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="relative aspect-square rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border-2 md:border-4 border-white shadow-lg group"
            >
              <Image
                src={src}
                alt={`Spiritual Image ${idx + 4}`}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* IMAGE 6 - Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          animate={{ y: [0, 10, 0] }}
          transition={{ 
            y: { repeat: Infinity, duration: 8, ease: "easeInOut" },
            default: { duration: 1.2 }
          }}
          className="relative aspect-[16/9] w-full group overflow-hidden rounded-[2rem] border-4 border-white shadow-xl shadow-primary/5"
        >
          <Image
            src={images[5]}
            alt="Divine Atmosphere"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(13,148,255,0.05)] pointer-events-none" />
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        </motion.div>

      </div>
    </div>
  );
}