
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

export default function SukoonSection({ isActive }: { isActive?: boolean }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const AnimatedImage = ({ src, index, fullWidth = false }: { src: string, index: number, fullWidth?: boolean }) => {
    return (
      <div className={cn("overflow-visible relative p-1 mb-1", fullWidth ? "w-full" : "w-1/2")}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className={cn(
            "relative bg-white shadow-xl transition-all duration-700 rounded-[2rem] border-[0.5px] border-white/60 w-full overflow-hidden",
            fullWidth ? "aspect-[16/10]" : "aspect-square"
          )}
        >
          <Image
            src={src}
            alt={`Sukoon Memory ${index + 1}`}
            fill
            className="object-cover transition-transform duration-[5s] hover:scale-110"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={index < 3}
          />
          <div className="absolute inset-0 bg-primary/5 opacity-0 hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
        </motion.div>
      </div>
    );
  };

  const PolaroidFrame = ({ src, index }: { src: string, index: number }) => {
    // Specific scattered offsets to create the overlapping scrapbook look from reference
    const scatterOffsets = [
      { x: '10%', y: '0', rotate: 6, zIndex: 10, entryDir: 'right' },  // Top Right
      { x: '-15%', y: '-40px', rotate: -8, zIndex: 20, entryDir: 'left' }, // Mid Left
      { x: '12%', y: '-80px', rotate: 5, zIndex: 15, entryDir: 'right' }, // Mid Right
      { x: '-10%', y: '-120px', rotate: -10, zIndex: 25, entryDir: 'bottom' }, // Bottom Left
      { x: '8%', y: '-160px', rotate: 7, zIndex: 22, entryDir: 'bottom' }, // Bottom Right
    ];

    const offset = scatterOffsets[index % scatterOffsets.length];
    
    return (
      <motion.div
        initial={{ 
          opacity: 0, 
          x: offset.entryDir === 'left' ? -100 : offset.entryDir === 'right' ? 100 : 0,
          y: offset.entryDir === 'bottom' ? 100 : 0,
          rotate: offset.rotate * 2,
          filter: 'blur(20px)'
        }}
        whileInView={{ 
          opacity: 1, 
          x: offset.x, 
          y: offset.y, 
          rotate: offset.rotate,
          filter: 'blur(0px)'
        }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ 
          duration: 1.8, 
          ease: [0.22, 1, 0.36, 1],
          delay: index * 0.1 
        }}
        style={{ zIndex: offset.zIndex }}
        className="relative w-full max-w-[280px] sm:max-w-[320px] mx-auto mb-[-60px]"
      >
        <motion.div
          animate={{
            rotate: [offset.rotate - 1, offset.rotate + 1, offset.rotate - 1],
            y: [0, 8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 5 + index,
            ease: "easeInOut",
          }}
          className="bg-white p-2.5 pb-10 shadow-[0_15px_40px_rgba(0,0,0,0.12)] border-[0.5px] border-white/40 relative group cursor-pointer"
        >
          <div className="relative aspect-square w-full overflow-hidden">
            <Image
              src={src}
              alt={`Collage Memory ${index}`}
              fill
              className="object-cover grayscale-[0.2] contrast-[1.1] transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110"
              sizes="(max-width: 768px) 80vw, 30vw"
            />
          </div>
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </motion.div>
      </motion.div>
    );
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col items-center max-w-6xl mx-auto px-4 pb-60 overflow-x-hidden">
      {/* Autoplay Audio Handler via YouTube IFrame */}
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
        className="glass relative px-6 py-4 rounded-[2.5rem] border-[0.5px] border-primary/20 shadow-2xl mb-16 text-center max-w-[180px] w-full"
      >
        <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-[3rem] -z-10" />
        <h2 className="font-headline text-2xl md:text-3xl text-black font-bold tracking-tight neon-text-blue leading-tight">
          Maa Kali
        </h2>
        <div className="text-[8px] text-primary/60 uppercase tracking-[0.4em] mt-1 font-bold font-body">Divine Serenity</div>
      </motion.div>

      {/* Upper Immersive Gallery */}
      <div className="w-full space-y-2 mb-32">
        <AnimatedImage src={images[0]} index={0} fullWidth />
        <div className="flex gap-2">
          <AnimatedImage src={images[1]} index={1} />
          <AnimatedImage src={images[2]} index={2} />
        </div>
        <div className="flex gap-2">
          <AnimatedImage src={images[3]} index={3} />
          <AnimatedImage src={images[4]} index={4} />
        </div>
        <AnimatedImage src={images[5]} index={5} fullWidth />
        <AnimatedImage src={images[6]} index={6} fullWidth />
        <div className="flex gap-2">
          <AnimatedImage src={images[7]} index={7} />
          <AnimatedImage src={images[8]} index={8} />
        </div>
        <AnimatedImage src={images[9]} index={9} fullWidth />
      </div>

      {/* Scattered Polaroid Collage Section */}
      <div className="w-full relative pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="h-[1px] w-32 bg-primary/30 mx-auto mb-8" />
          <motion.h3 
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="font-headline text-6xl md:text-8xl text-black font-bold tracking-tighter neon-text-blue uppercase"
          >
            Sukoon
          </motion.h3>
        </motion.div>

        {/* The Random Scattered Overlapping Collage Container */}
        <div className="relative flex flex-col items-center w-full px-4 overflow-visible max-w-lg mx-auto">
          {collageImages.map((src, idx) => (
            <PolaroidFrame key={`collage-${idx}`} src={src} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
