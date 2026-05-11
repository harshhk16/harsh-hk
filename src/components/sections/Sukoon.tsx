"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Pause, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const images = [
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495705/AdobeStock_1640653906_g5qlpp.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495708/AdobeStock_1560576893_eqpxgg.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495702/AdobeStock_1296039578_zzkazm.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495709/AdobeStock_1879634673_ft91f1.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495707/AdobeStock_1423460327_ljfo2e.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495703/AdobeStock_1423459798_ztdhtx.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778510740/AdobeStock_1800893720_cxprr0.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778510738/AdobeStock_1555571309_ppi8zk.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778510738/AdobeStock_1543715271_waxzjh.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778510738/AdobeStock_1548103247_madyjd.jpg"
];

interface AnimationConfig {
  entryX: number;
  entryY: number;
  entryRotate: number;
  wiggleDuration: number;
  wiggleDelay: number;
}

export default function SukoonSection({ isActive }: { isActive?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(true); // Default to true for autoplay requirement
  const [configs, setConfigs] = useState<AnimationConfig[]>([]);

  useEffect(() => {
    const newConfigs = images.map((_, i) => {
      const directions = [
        { x: -100, y: 0, rotate: -15 },
        { x: 100, y: 0, rotate: 15 },
        { x: 0, y: 100, rotate: 0 },
      ];
      const selectedDir = directions[i % directions.length];
      
      return {
        entryX: selectedDir.x,
        entryY: selectedDir.y,
        entryRotate: selectedDir.rotate,
        wiggleDuration: 4 + Math.random() * 4,
        wiggleDelay: Math.random() * -8,
      };
    });
    setConfigs(newConfigs);
  }, []);

  const AnimatedImage = ({ src, index, fullWidth = false }: { src: string, index: number, fullWidth?: boolean }) => {
    const config = configs[index];
    if (!config) return null;

    return (
      <div className="p-1 overflow-visible mb-1">
        <motion.div
          initial={{ 
            opacity: 0, 
            x: config.entryX, 
            y: config.entryY, 
            rotate: config.entryRotate,
            filter: 'blur(30px) brightness(1.2)'
          }}
          whileInView={{ 
            opacity: 1, 
            x: 0, 
            y: 0, 
            rotate: 0,
            filter: 'blur(0px) brightness(1)'
          }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ 
            duration: 2, 
            ease: [0.22, 1, 0.36, 1],
            delay: (index % 2) * 0.1 
          }}
          className="relative"
        >
          <div className="p-3 overflow-visible">
            <motion.div
              animate={{
                rotate: [-1, 1, -1],
                y: [-4, 4, -4],
              }}
              transition={{
                repeat: Infinity,
                duration: config.wiggleDuration,
                ease: "easeInOut",
                delay: config.wiggleDelay
              }}
              whileHover={{ 
                scale: 1.04,
                filter: 'drop-shadow(0 0 20px rgba(13,148,255,0.2))'
              }}
              className={cn(
                "relative group rounded-[1.8rem] border-[0.5px] border-white/60 bg-white shadow-xl transition-all duration-700",
                fullWidth ? "aspect-[16/10] w-full" : "aspect-square w-full"
              )}
            >
              <div className="relative w-full h-full overflow-hidden rounded-[1.75rem] m-[0.5px]">
                <Image
                  src={src}
                  alt={`Sukoon Memory ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-[3s] group-hover:scale-110"
                  priority={index < 3}
                />
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
                <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(255,255,255,0.15)] pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center max-w-5xl mx-auto px-1 md:px-6 pb-32 overflow-x-hidden">
      {/* Hidden Audio via YouTube IFrame - Start directly from 1:07 */}
      {isPlaying && (
        <div className="hidden">
          <iframe 
            width="1" height="1" 
            src="https://www.youtube.com/embed/K4eF6STcy2g?autoplay=1&start=67" 
            allow="autoplay"
          ></iframe>
        </div>
      )}

      {/* Floating Music Controller + Arrow Indicator */}
      <div className="fixed top-24 right-6 z-[40] flex flex-col items-center gap-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-primary"
        >
          <ArrowDown size={32} strokeWidth={3} className="drop-shadow-[0_0_10px_rgba(13,148,255,0.5)]" />
        </motion.div>

        <motion.button
          onClick={() => setIsPlaying(!isPlaying)}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center glass border-white/80 shadow-2xl transition-all duration-700",
            isPlaying ? "bg-primary/20 text-primary animate-pulse" : "bg-white/95 text-black"
          )}
        >
          {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" className="ml-1" />}
        </motion.button>
      </div>

      {/* Luxury Header Box */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ 
          opacity: 1, 
          y: [0, -6, 0],
          rotate: [0, 0.3, 0, -0.3, 0]
        }}
        transition={{ 
          opacity: { duration: 1.5 }, 
          y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
          rotate: { repeat: Infinity, duration: 8, ease: "easeInOut" }
        }}
        className="glass relative px-12 py-10 rounded-[2.5rem] border-[0.5px] border-primary/20 shadow-2xl mb-12 text-center max-w-[360px] w-full"
      >
        <div className="absolute inset-0 bg-primary/5 blur-2xl rounded-[2.5rem] -z-10" />
        <h2 className="font-headline text-5xl md:text-7xl text-black font-bold tracking-tight neon-text-blue">
          Maa Kali
        </h2>
        <div className="text-[11px] text-primary/60 uppercase tracking-[0.5em] mt-4 font-bold font-body">Divine Serenity</div>
      </motion.div>

      {/* Gallery Layout - Optimized for Phone View */}
      <div className="w-full space-y-0.5 px-1">
        <AnimatedImage src={images[0]} index={0} fullWidth />
        
        <div className="grid grid-cols-2 gap-0.5">
          <AnimatedImage src={images[1]} index={1} />
          <AnimatedImage src={images[2]} index={2} />
        </div>
        
        <div className="grid grid-cols-2 gap-0.5">
          <AnimatedImage src={images[3]} index={3} />
          <AnimatedImage src={images[4]} index={4} />
        </div>
        
        <AnimatedImage src={images[5]} index={5} fullWidth />
        
        <AnimatedImage src={images[6]} index={6} fullWidth />
        
        <div className="grid grid-cols-2 gap-0.5">
          <AnimatedImage src={images[7]} index={7} />
          <AnimatedImage src={images[8]} index={8} />
        </div>
        
        <AnimatedImage src={images[9]} index={9} fullWidth />
      </div>
    </div>
  );
}
