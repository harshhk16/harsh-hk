
"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SectionTransitionProps {
  children: React.ReactNode;
  isActive: boolean;
}

export function SectionTransition({ children, isActive }: SectionTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          initial={{ opacity: 0, filter: 'blur(20px)', y: 20 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          exit={{ opacity: 0, filter: 'blur(20px)', y: -20 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen w-full pt-12 pb-32 px-6"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
