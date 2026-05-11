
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

export default function SukoonSection({ isActive }: { isActive?: boolean }) {
  const GalleryItem = ({ src, fullWidth = false, idx = 0 }: { src: string, fullWidth?: boolean, idx?: number }) => (
    <div className={cn("p-2 mb-2", fullWidth ? "w-full" : "w-1/2")}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut", delay: idx * 0.05 }}
        style={{ transform: 'translate3d(0,0,0)', willChange: 'transform, opacity' }}
        className={cn(
          "relative bg-white shadow-md border-[0.5px] border-white/60 overflow-hidden rounded-2xl group",
          fullWidth ? "aspect-[16/10]" : "aspect-square"
        )}
      >
        <Image 
          src={src} 
          alt="" 
          fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-110" 
          sizes="(max-width: 768px) 100vw, 50vw" 
          loading="lazy" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </motion.div>
    </div>
  );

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
        className="glass relative px-12 py-10 md:px-20 md:py-14 rounded-[3.5rem] border-primary/10 shadow-xl mb-24 text-center max-w-[600px] w-full"
      >
        <h2 className="font-headline text-5xl md:text-8xl text-black font-bold neon-text-blue leading-tight mb-3">
          Maa Kali
        </h2>
        <div className="text-[12px] md:text-sm text-primary/70 uppercase tracking-[0.6em] font-bold">Divine Serenity</div>
      </motion.div>

      {/* Clean Elegant Gallery */}
      <div className="w-full flex flex-wrap">
        <GalleryItem src={images[0]} fullWidth idx={0} />
        <GalleryItem src={images[1]} idx={1} />
        <GalleryItem src={images[2]} idx={2} />
        <GalleryItem src={images[5]} fullWidth idx={3} />
        <GalleryItem src={images[7]} idx={4} />
        <GalleryItem src={images[8]} idx={5} />
        <GalleryItem src={images[9]} fullWidth idx={6} />
      </div>

      {/* Sukoon Centerpiece */}
      <div className="w-full relative py-32">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="h-[1px] w-32 bg-primary/20 mx-auto mb-10" />
          <h3 className="font-headline text-7xl md:text-[12rem] text-black font-bold tracking-tighter neon-text-blue uppercase animate-pulse-soft">
            Sukoon
          </h3>
        </motion.div>
      </div>
    </div>
  );
}
