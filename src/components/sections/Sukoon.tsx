"use client";

import React from 'react';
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
  const GalleryItem = ({ src, index, fullWidth = false }: { src: string, index: number, fullWidth?: boolean }) => (
    <div className={cn("p-1 mb-1", fullWidth ? "w-full" : "w-1/2")}>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
        className={cn(
          "relative bg-white shadow-md border-[0.5px] border-white/60 overflow-hidden",
          fullWidth ? "aspect-[16/10]" : "aspect-square"
        )}
      >
        <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
      </motion.div>
    </div>
  );

  const PolaroidFrame = ({ src, index }: { src: string, index: number }) => {
    const config = [
      { x: '10%', rotate: 4 },
      { x: '-12%', rotate: -5 },
      { x: '6%', rotate: 3 },
      { x: '-8%', rotate: -6 },
      { x: '9%', rotate: 5 },
    ][index % 5];
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: config.rotate * 1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: config.rotate }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative w-full max-w-[280px] sm:max-w-[320px] mx-auto mb-12"
        style={{ x: config.x }}
      >
        <div className="bg-white p-2 pb-14 shadow-lg border-[0.5px] border-black/5 relative group">
          <div className="relative aspect-square w-full overflow-hidden">
            <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 768px) 90vw, 40vw" />
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="flex flex-col items-center max-w-6xl mx-auto px-4 pb-40 overflow-x-hidden">
      {isActive && (
        <div className="hidden">
          <iframe 
            width="1" height="1" 
            src="https://www.youtube.com/embed/K4eF6STcy2g?autoplay=1&start=67" 
            allow="autoplay"
          ></iframe>
        </div>
      )}

      {/* Divine Header - Optimized */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="glass relative px-10 py-8 md:px-16 md:py-12 rounded-[3rem] border-primary/10 shadow-xl mb-24 text-center max-w-[380px] w-full"
      >
        <h2 className="font-headline text-4xl md:text-5xl text-black font-bold neon-text-blue leading-tight mb-2">
          Maa Kali
        </h2>
        <div className="text-[10px] md:text-xs text-primary/70 uppercase tracking-[0.5em] font-bold">Divine Serenity</div>
      </motion.div>

      <div className="w-full space-y-1 mb-32">
        <GalleryItem src={images[0]} index={0} fullWidth />
        <div className="flex gap-1">
          <GalleryItem src={images[1]} index={1} />
          <GalleryItem src={images[2]} index={2} />
        </div>
        <GalleryItem src={images[5]} index={5} fullWidth />
        <div className="flex gap-1">
          <GalleryItem src={images[7]} index={7} />
          <GalleryItem src={images[8]} index={8} />
        </div>
        <GalleryItem src={images[9]} index={9} fullWidth />
      </div>

      {/* Collage Section - Optimized */}
      <div className="w-full relative pt-10">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="h-[1px] w-32 bg-primary/20 mx-auto mb-8" />
          <h3 className="font-headline text-6xl md:text-8xl text-black font-bold tracking-tighter neon-text-blue uppercase">
            Sukoon
          </h3>
        </motion.div>

        <div className="relative flex flex-col items-center w-full px-4 max-w-lg mx-auto">
          {collageImages.map((src, idx) => (
            <PolaroidFrame key={`collage-${idx}`} src={src} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}