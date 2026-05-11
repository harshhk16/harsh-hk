"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';

const images = [
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495705/AdobeStock_1640653906_g5qlpp.jpg", // 1
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495708/AdobeStock_1560576893_eqpxgg.jpg", // 2
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495702/AdobeStock_1296039578_zzkazm.jpg", // 3
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495709/AdobeStock_1879634673_ft91f1.jpg", // 4
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495707/AdobeStock_1423460327_ljfo2e.jpg", // 5
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495703/AdobeStock_1423459798_ztdhtx.jpg", // 6
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778510740/AdobeStock_1800893720_cxprr0.jpg", // 7
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778510738/AdobeStock_1555571309_ppi8zk.jpg", // 8
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778510738/AdobeStock_1543715271_waxzjh.jpg", // 9
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778510738/AdobeStock_1548103247_madyjd.jpg"  // 10
];

interface AnimationConfig {
  x: number;
  y: number;
  rotate: number;
  wiggleDuration: number;
  wiggleDelay: number;
}

export default function SukoonSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [configs, setConfigs] = useState<AnimationConfig[]>([]);

  useEffect(() => {
    const newConfigs = images.map((_, i) => ({
      x: i % 3 === 0 ? -100 : i % 3 === 1 ? 100 : 0,
      y: i % 3 === 2 ? 100 : 0,
      rotate: i % 2 === 0 ? -5 : 5,
      wiggleDuration: 4 + Math.random() * 4,
      wiggleDelay: Math.random() * -5,
    }));
    setConfigs(newConfigs);
    
    return () => setIsPlaying(false);
  }, []);

  const AnimatedImage = ({ src, index, fullWidth = false }: { src: string, index: number, fullWidth?: boolean }) => {
    const config = configs[index];
    if (!config) return null;

    return (
      <motion.div
        initial={{ 
          opacity: 0, 
          x: config.x, 
          y: config.y, 
          rotate: config.rotate,
          filter: 'blur(20px)'
        }}
        whileInView={{ 
          opacity: 1, 
          x: 0, 
          y: 0, 
          rotate: 0,
          filter: 'blur(0px)'
        }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative group overflow-hidden rounded-[2rem] border-4 border-white shadow-xl shadow-primary/5 mb-8",
          fullWidth ? "aspect-[16/9] w-full" : "aspect-square w-full"
        )}
      >
        <motion.div
          animate={{
            rotate: [-1, 1, -1],
            y: [-5, 5, -5],
          }}
          transition={{
            repeat: Infinity,
            duration: config.wiggleDuration,
            ease: "easeInOut",
            delay: config.wiggleDelay
          }}
          className="w-full h-full"
        >
          <Image
            src={src}
            alt={`Sukoon Memory ${index + 1}`}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          {/* Soft blue glow overlay */}
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(13,148,255,0.1)] opacity-40 pointer-events-none" />
        </motion.div>
      </motion.div>
    );
  };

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

      {/* Divine Gallery Layout */}
      <div className="w-full space-y-4 md:space-y-8">
        
        {/* ROW 1: Hero 1 */}
        <AnimatedImage src={images[0]} index={0} fullWidth />

        {/* ROW 2: Grid 1 */}
        <div className="grid grid-cols-2 gap-4 md:gap-8">
          <AnimatedImage src={images[1]} index={1} />
          <AnimatedImage src={images[2]} index={2} />
        </div>

        {/* ROW 3: Grid 2 */}
        <div className="grid grid-cols-2 gap-4 md:gap-8">
          <AnimatedImage src={images[3]} index={3} />
          <AnimatedImage src={images[4]} index={4} />
        </div>

        {/* ROW 4: Hero 2 */}
        <AnimatedImage src={images[5]} index={5} fullWidth />

        {/* ROW 5: Hero 3 (NEW) */}
        <AnimatedImage src={images[6]} index={6} fullWidth />

        {/* ROW 6: Grid 3 (NEW) */}
        <div className="grid grid-cols-2 gap-4 md:gap-8">
          <AnimatedImage src={images[7]} index={7} />
          <AnimatedImage src={images[8]} index={8} />
        </div>

        {/* ROW 7: Hero 4 (NEW) */}
        <AnimatedImage src={images[9]} index={9} fullWidth />

      </div>
    </div>
  );
}
