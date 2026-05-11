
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
  collageRotate: number;
  collageDelay: number;
}

export default function SukoonSection({ isActive }: { isActive?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(true);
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
        collageRotate: (Math.random() - 0.5) * 22, // Slightly more rotation for collage feel
        collageDelay: Math.random() * 0.4
      };
    });
    setConfigs(newConfigs);
    
    if (isActive) {
      setIsPlaying(true);
    }
  }, [isActive]);

  const AnimatedImage = ({ src, index, fullWidth = false, isCollage = false }: { src: string, index: number, fullWidth?: boolean, isCollage?: boolean }) => {
    const config = configs[index];
    if (!config) return null;

    return (
      <div className={cn("overflow-visible", isCollage ? "mb-4 break-inside-avoid p-1" : "p-1 mb-1")}>
        <motion.div
          initial={{ 
            opacity: 0, 
            x: config.entryX, 
            y: config.entryY, 
            rotate: isCollage ? config.collageRotate : config.entryRotate,
            filter: 'blur(30px) brightness(1.2)'
          }}
          whileInView={{ 
            opacity: 1, 
            x: 0, 
            y: 0, 
            rotate: isCollage ? config.collageRotate : 0,
            filter: 'blur(0px) brightness(1)'
          }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ 
            duration: 2, 
            ease: [0.22, 1, 0.36, 1],
            delay: isCollage ? config.collageDelay : (index % 2) * 0.1 
          }}
          className="relative"
        >
          <div className="overflow-visible">
            <motion.div
              animate={{
                rotate: isCollage 
                  ? [config.collageRotate - 1.2, config.collageRotate + 1.2, config.collageRotate - 1.2] 
                  : [-1, 1, -1],
                y: isCollage ? [-6, 6, -6] : [-4, 4, -4],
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
                filter: 'drop-shadow(0 0 25px rgba(13,148,255,0.3))',
                zIndex: 50
              }}
              className={cn(
                "relative group bg-white shadow-xl transition-all duration-700",
                isCollage 
                  ? "rounded-none border-[0.3px] border-white/80 p-1.5 pb-10" // Sharp edges for collage
                  : "rounded-[1.8rem] border-[0.5px] border-white/60 aspect-square w-full",
                fullWidth && !isCollage ? "aspect-[16/10] w-full" : ""
              )}
            >
              <div className={cn(
                "relative w-full h-full overflow-hidden m-[0.5px]",
                isCollage ? "rounded-none" : "rounded-[1.75rem]"
              )}>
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
    <div className="flex flex-col items-center max-w-6xl mx-auto px-1 md:px-6 pb-32 overflow-x-hidden">
      {/* Hidden Audio via YouTube IFrame - Starts from 1:07 */}
      {isPlaying && isActive && (
        <div className="hidden">
          <iframe 
            width="1" height="1" 
            src="https://www.youtube.com/embed/K4eF6STcy2g?autoplay=1&start=67" 
            allow="autoplay"
          ></iframe>
        </div>
      )}

      {/* Floating Music Controller */}
      <div className="fixed top-24 right-6 z-[40] flex flex-col items-center gap-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-primary"
        >
          <ArrowDown size={55} strokeWidth={3} className="drop-shadow-[0_0_15px_rgba(13,148,255,0.6)]" />
        </motion.div>

        <motion.button
          onClick={() => setIsPlaying(!isPlaying)}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          className={cn(
            "w-32 h-32 rounded-full flex items-center justify-center glass border-white/80 shadow-2xl transition-all duration-700",
            isPlaying ? "bg-primary/20 text-primary animate-pulse" : "bg-white/95 text-black"
          )}
        >
          {isPlaying ? <Pause size={64} fill="currentColor" /> : <Play size={64} fill="currentColor" className="ml-1" />}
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
        className="glass relative px-16 py-12 rounded-[3rem] border-[0.5px] border-primary/20 shadow-2xl mb-16 text-center max-w-[420px] w-full"
      >
        <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-[3rem] -z-10" />
        <h2 className="font-headline text-7xl md:text-9xl text-black font-bold tracking-tight neon-text-blue">
          Maa Kali
        </h2>
        <div className="text-[14px] text-primary/60 uppercase tracking-[0.6em] mt-6 font-bold font-body">Divine Serenity</div>
      </motion.div>

      {/* Primary Gallery Layout - Mobile Responsive */}
      <div className="w-full space-y-0.5 px-1 mb-24">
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

      {/* Aesthetic Polaroid Collage Section */}
      <div className="w-full mt-32">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="h-[1px] w-48 bg-primary/30 mx-auto mb-8" />
          <h3 className="font-headline text-3xl md:text-5xl text-black/60 italic tracking-widest uppercase">
            Memories of Peace
          </h3>
        </motion.div>

        {/* Updated Collage Container - Tighter Gaps and Larger Images for Mobile */}
        <div className="columns-2 md:columns-3 lg:columns-3 gap-2 w-full px-2 overflow-visible">
          {images.map((src, idx) => (
            <AnimatedImage 
              key={`collage-${idx}`} 
              src={src} 
              index={idx} 
              isCollage 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
