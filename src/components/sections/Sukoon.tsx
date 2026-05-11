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
  const GalleryItem = ({ src, fullWidth = false }: { src: string, fullWidth?: boolean }) => (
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
        <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" loading="lazy" />
      </motion.div>
    </div>
  );

  const PolaroidFrame = ({ src, index }: { src: string, index: number }) => {
    const config = [
      { rotate: 4, x: 10 },
      { rotate: -5, x: -12 },
      { rotate: 3, x: 6 },
      { rotate: -6, x: -8 },
      { rotate: 5, x: 9 },
    ][index % 5];
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: config.rotate * 1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: config.rotate }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative w-full max-w-[320px] mx-auto mb-4"
        style={{ x: `${config.x}%`, willChange: 'transform' }}
      >
        <div 
          className="bg-white p-3 pb-16 shadow-xl border-[0.5px] border-black/5 relative animate-wiggle"
          style={{ '--wiggle-rot': `${config.rotate}deg` } as any}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 768px) 80vw, 300px" loading="lazy" />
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

      {/* Divine Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="glass relative px-12 py-10 md:px-20 md:py-14 rounded-[3.5rem] border-primary/10 shadow-xl mb-24 text-center max-w-[500px] w-full"
      >
        <h2 className="font-headline text-5xl md:text-7xl text-black font-bold neon-text-blue leading-tight mb-3">
          Maa Kali
        </h2>
        <div className="text-[12px] md:text-sm text-primary/70 uppercase tracking-[0.6em] font-bold">Divine Serenity</div>
      </motion.div>

      {/* Upper Gallery */}
      <div className="w-full space-y-1 mb-32">
        <GalleryItem src={images[0]} fullWidth />
        <div className="flex gap-1">
          <GalleryItem src={images[1]} />
          <GalleryItem src={images[2]} />
        </div>
        <GalleryItem src={images[5]} fullWidth />
        <div className="flex gap-1">
          <GalleryItem src={images[7]} />
          <GalleryItem src={images[8]} />
        </div>
        <GalleryItem src={images[9]} fullWidth />
      </div>

      {/* Collage Section */}
      <div className="w-full relative pt-10">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="h-[1px] w-32 bg-primary/20 mx-auto mb-10" />
          <h3 className="font-headline text-7xl md:text-9xl text-black font-bold tracking-tighter neon-text-blue uppercase animate-pulse-soft">
            Sukoon
          </h3>
        </motion.div>

        <div className="relative flex flex-col items-center w-full px-2 max-w-md mx-auto space-y-2">
          {collageImages.map((src, idx) => (
            <PolaroidFrame key={`collage-${idx}`} src={src} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}