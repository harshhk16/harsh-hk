
"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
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

const collageImages = [
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495702/AdobeStock_1296039578_zzkazm.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495709/AdobeStock_1879634673_ft91f1.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495707/AdobeStock_1423460327_ljfo2e.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495703/AdobeStock_1423459798_ztdhtx.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778510740/AdobeStock_1800893720_cxprr0.jpg"
];

interface AnimationConfig {
  entryX: number;
  entryY: number;
  entryRotate: number;
  wiggleDuration: number;
  wiggleDelay: number;
  collageRotate: number;
  collageDelay: number;
}

export default function SukoonSection({ isActive }: { isActive?: boolean }) {
  const [configs, setConfigs] = useState<AnimationConfig[]>([]);

  useEffect(() => {
    const allImgsCount = images.length + collageImages.length;
    const newConfigs = Array.from({ length: allImgsCount }).map((_, i) => {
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
        collageRotate: (Math.random() - 0.5) * 10,
        collageDelay: (i % 5) * 0.15
      };
    });
    setConfigs(newConfigs);
  }, []);

  // Hidden Audio for Sukoon Section
  useEffect(() => {
    if (isActive) {
      // Audio is handled by the YouTube iframe below
    }
  }, [isActive]);

  const AnimatedImage = ({ src, index, fullWidth = false, isCollage = false }: { src: string, index: number, fullWidth?: boolean, isCollage?: boolean }) => {
    const config = configs[index] || {
      entryX: 0, entryY: 20, entryRotate: 0, 
      wiggleDuration: 5, wiggleDelay: 0, 
      collageRotate: 0, collageDelay: 0
    };

    return (
      <div className={cn(
        "overflow-visible", 
        isCollage ? "mb-2 break-inside-avoid px-1" : "p-1 mb-1"
      )}>
        <motion.div
          initial={{ 
            opacity: 0, 
            x: config.entryX, 
            y: config.entryY, 
            rotate: isCollage ? config.collageRotate : config.entryRotate,
            filter: 'blur(20px) brightness(1.2)'
          }}
          whileInView={{ 
            opacity: 1, 
            x: 0, 
            y: 0, 
            rotate: isCollage ? config.collageRotate : 0,
            filter: 'blur(0px) brightness(1)'
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ 
            duration: 1.8, 
            ease: [0.22, 1, 0.36, 1],
            delay: isCollage ? config.collageDelay : 0 
          }}
          className="relative"
        >
          <motion.div
            animate={{
              rotate: isCollage 
                ? [config.collageRotate - 1, config.collageRotate + 1, config.collageRotate - 1] 
                : [-0.8, 0.8, -0.8],
              y: isCollage ? [-5, 5, -5] : [-4, 4, -4],
            }}
            transition={{
              repeat: Infinity,
              duration: config.wiggleDuration,
              ease: "easeInOut",
              delay: config.wiggleDelay
            }}
            whileHover={{ 
              scale: 1.05,
              rotate: isCollage ? config.collageRotate : 0,
              filter: 'drop-shadow(0 0 40px rgba(13,148,255,0.45))',
              zIndex: 50
            }}
            className={cn(
              "relative bg-white shadow-xl transition-all duration-700",
              isCollage 
                ? "rounded-none border-[0.5px] border-white/80 aspect-[3/4] w-full"
                : "rounded-[2rem] border-[0.5px] border-white/60 aspect-square w-full",
              fullWidth && !isCollage ? "aspect-[16/10]" : ""
            )}
          >
            <div className={cn(
              "relative w-full h-full overflow-hidden",
              isCollage ? "rounded-none" : "rounded-[1.9rem]"
            )}>
              <Image
                src={src}
                alt={`Sukoon Memory ${index + 1}`}
                fill
                className="object-cover transition-transform duration-[5s] group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={index < 3}
              />
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center max-w-6xl mx-auto px-2 md:px-6 pb-48 overflow-x-hidden">
      {/* Autoplay Audio - Start at 1:07 */}
      {isActive && (
        <div className="hidden">
          <iframe 
            width="1" height="1" 
            src="https://www.youtube.com/embed/K4eF6STcy2g?autoplay=1&start=67" 
            allow="autoplay"
          ></iframe>
        </div>
      )}

      {/* Maa Kali Divine Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ 
          opacity: 1, 
          y: [0, -8, 0],
          rotate: [0, 0.5, 0, -0.5, 0]
        }}
        transition={{ 
          opacity: { duration: 1.5 }, 
          y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
          rotate: { repeat: Infinity, duration: 8, ease: "easeInOut" }
        }}
        className="glass relative px-8 py-5 rounded-[2.5rem] border-[0.5px] border-primary/20 shadow-2xl mb-20 text-center max-w-[220px] w-full"
      >
        <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-[3rem] -z-10" />
        <h2 className="font-headline text-3xl md:text-4xl text-black font-bold tracking-tight neon-text-blue leading-tight">
          Maa Kali
        </h2>
        <div className="text-[9px] text-primary/60 uppercase tracking-[0.5em] mt-1.5 font-bold font-body">Divine Serenity</div>
      </motion.div>

      {/* Upper Immersive Gallery */}
      <div className="w-full space-y-1 mb-32 px-1">
        <AnimatedImage src={images[0]} index={0} fullWidth />
        <div className="grid grid-cols-2 gap-1">
          <AnimatedImage src={images[1]} index={1} />
          <AnimatedImage src={images[2]} index={2} />
        </div>
        <div className="grid grid-cols-2 gap-1">
          <AnimatedImage src={images[3]} index={3} />
          <AnimatedImage src={images[4]} index={4} />
        </div>
        <AnimatedImage src={images[5]} index={5} fullWidth />
        <AnimatedImage src={images[6]} index={6} fullWidth />
        <div className="grid grid-cols-2 gap-1">
          <AnimatedImage src={images[7]} index={7} />
          <AnimatedImage src={images[8]} index={8} />
        </div>
        <AnimatedImage src={images[9]} index={9} fullWidth />
      </div>

      {/* Repeated Aesthetic Collage Section */}
      <div className="w-full mt-20 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="h-[1px] w-48 bg-primary/30 mx-auto mb-10" />
          <motion.h3 
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="font-headline text-6xl md:text-9xl text-black font-bold tracking-tighter neon-text-blue uppercase"
          >
            Sukoon
          </motion.h3>
        </motion.div>

        {/* The Tight Pinterest-Style Collage */}
        <div className="columns-2 md:columns-3 gap-2 w-full px-1 overflow-visible">
          {collageImages.map((src, idx) => (
            <AnimatedImage 
              key={`collage-${idx}`} 
              src={src} 
              index={images.length + idx} 
              isCollage 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
