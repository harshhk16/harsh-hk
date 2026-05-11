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
  const GalleryItem = ({ src, fullWidth = false, idx = 0 }: { src: string, fullWidth?: boolean, idx?: number }) => (
    <div className={cn("p-2 mb-4 w-full", !fullWidth && "sm:w-1/2")}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ transform: 'translate3d(0,0,0)', willChange: 'transform, opacity' }}
        className={cn(
          "relative bg-white shadow-xl overflow-hidden rounded-2xl border-[0.5px] border-black/5 group",
          fullWidth ? "aspect-[16/10]" : "aspect-[4/5]"
        )}
      >
        <Image 
          src={src} alt="" fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-105" 
          sizes="(max-width: 768px) 100vw, 50vw" 
          loading="lazy" 
        />
      </motion.div>
    </div>
  );

  return (
    <div className="flex flex-col items-center max-w-6xl mx-auto px-4 pb-60">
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
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="glass relative px-8 py-10 md:px-24 md:py-20 rounded-[3rem] border-primary/20 shadow-2xl mb-24 text-center max-w-[800px] w-full"
      >
        <h2 className="font-headline text-5xl md:text-9xl text-black font-bold neon-text-blue leading-tight mb-4">
          Maa Kali
        </h2>
        <div className="text-[10px] md:text-sm text-primary/70 uppercase tracking-[0.8em] font-bold">Divine Serenity</div>
      </motion.div>

      {/* Premium Gallery - Slightly Rounded */}
      <div className="w-full flex flex-wrap mb-32">
        <GalleryItem src={images[0]} fullWidth idx={0} />
        <GalleryItem src={images[1]} idx={1} />
        <GalleryItem src={images[2]} idx={2} />
        <GalleryItem src={images[5]} fullWidth idx={3} />
        <GalleryItem src={images[7]} idx={4} />
      </div>

      {/* Optimized Sukoon Centerpiece */}
      <div className="w-full relative py-20 mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="font-headline text-6xl md:text-[12rem] text-black font-bold tracking-tighter neon-text-blue uppercase">
            Sukoon
          </h3>
          <div className="h-[1.5px] w-24 bg-primary/40 mx-auto mt-8" />
        </motion.div>
      </div>

      {/* Fixed Repeated Collage - Visible and Tight */}
      <div className="relative w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
        {collageImages.map((src, idx) => {
          const rotation = idx % 2 === 0 ? (idx % 3 + 4) : -(idx % 3 + 4);

          return (
            <motion.div
              key={`collage-${idx}`}
              initial={{ opacity: 0, y: 30, rotate: rotation * 1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: rotation }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ transform: 'translate3d(0,0,0)', willChange: 'transform, opacity' }}
              className="relative group w-full"
            >
              <div 
                className="bg-white p-2 pb-14 shadow-2xl border-[0.5px] border-black/5 rounded-none animate-wiggle" 
                style={{ '--wiggle-rot': `${rotation}deg` } as any}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-50">
                  <Image 
                    src={src} alt="" fill 
                    className="object-cover" 
                    sizes="(max-width: 768px) 100vw, 33vw" 
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}