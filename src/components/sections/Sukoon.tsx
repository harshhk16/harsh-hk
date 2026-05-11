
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

const repeatedImages = [
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495702/AdobeStock_1296039578_zzkazm.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495709/AdobeStock_1879634673_ft91f1.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495707/AdobeStock_1423460327_ljfo2e.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778495703/AdobeStock_1423459798_ztdhtx.jpg",
  "https://res.cloudinary.com/dso0cbtl9/image/upload/q_auto/f_auto/v1778510740/AdobeStock_1800893720_cxprr0.jpg"
];

export default function SukoonSection({ isActive }: { isActive?: boolean }) {
  const GalleryItem = ({ src, fullWidth = false, idx = 0 }: { src: string, fullWidth?: boolean, idx?: number }) => (
    <div className={cn("p-3 mb-4", fullWidth ? "w-full" : "w-1/2")}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: "easeOut", delay: idx * 0.1 }}
        style={{ transform: 'translate3d(0,0,0)', willChange: 'transform, opacity' }}
        className={cn(
          "relative bg-white shadow-xl overflow-hidden rounded-[2.5rem] border-[0.5px] border-black/5 group",
          fullWidth ? "aspect-[16/10]" : "aspect-[4/5]"
        )}
      >
        <Image 
          src={src} alt="" fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-105" 
          sizes="(max-width: 768px) 100vw, 50vw" 
          loading="lazy" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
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

      {/* Divine Header - Big & Majestic */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="glass relative px-12 py-12 md:px-24 md:py-20 rounded-[4rem] border-primary/20 shadow-2xl mb-32 text-center max-w-[800px] w-full"
      >
        <h2 className="font-headline text-6xl md:text-[10rem] text-black font-bold neon-text-blue leading-none mb-6">
          Maa Kali
        </h2>
        <div className="text-[12px] md:text-sm text-primary/70 uppercase tracking-[1em] font-bold">Divine Serenity</div>
      </motion.div>

      {/* Top Gallery - Clean & Premium Rounded */}
      <div className="w-full flex flex-wrap mb-40">
        <GalleryItem src={images[0]} fullWidth idx={0} />
        <GalleryItem src={images[1]} idx={1} />
        <GalleryItem src={images[2]} idx={2} />
        <GalleryItem src={images[5]} fullWidth idx={3} />
        <GalleryItem src={images[7]} idx={4} />
        <GalleryItem src={images[8]} idx={5} />
      </div>

      {/* Centerpiece Text - Big Bold Black with Blue Glow */}
      <div className="w-full relative py-32 mb-40">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="font-headline text-8xl md:text-[15rem] text-black font-bold tracking-tighter neon-text-blue uppercase animate-float">
            Sukoon
          </h3>
          <div className="h-[2px] w-40 bg-primary/40 mx-auto mt-12" />
        </motion.div>
      </div>

      {/* Bottom Repeated Collage - Sharp Scattered Polaroid */}
      <div className="relative w-full flex flex-col gap-16 items-center sm:block sm:columns-2 lg:columns-3 px-2">
        {repeatedImages.map((src, idx) => {
          const rotation = idx % 2 === 0 ? (idx % 3 + 4) : -(idx % 3 + 4);
          const entryX = idx % 2 === 0 ? -40 : 40;
          const entryY = 30;

          return (
            <motion.div
              key={`repeat-${idx}`}
              initial={{ opacity: 0, x: entryX, y: entryY, rotate: rotation * 2, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: rotation, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut", delay: idx * 0.1 }}
              style={{ transform: 'translate3d(0,0,0)', willChange: 'transform, opacity' }}
              className="mb-16 break-inside-avoid relative group"
            >
              <div className="bg-white p-1.5 pb-12 shadow-[0_15px_45px_rgba(0,0,0,0.12)] border-[0.5px] border-black/5 rounded-none animate-wiggle" style={{ '--wiggle-rot': `${rotation}deg` } as any}>
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-50">
                  <Image 
                    src={src} alt="" fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-110" 
                    sizes="(max-width: 768px) 100vw, 33vw" 
                    loading="lazy" 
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
