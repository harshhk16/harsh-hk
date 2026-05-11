
"use client";

import React, { useEffect, useState, memo } from 'react';
import { Heart } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export const FloatingParticles = memo(function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Highly optimized particle count for mobile stability
    const newParticles: Particle[] = Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 5 + 3,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * -20,
      opacity: Math.random() * 0.1 + 0.05,
    }));
    setParticles(newParticles);
    
    return () => setParticles([]);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            bottom: '-10%',
            opacity: p.opacity,
            animation: `float-up-optimized ${p.duration}s linear infinite ${p.delay}s`,
            willChange: 'transform',
            transform: 'translate3d(0,0,0)'
          }}
        >
          <Heart 
            size={p.size} 
            className="text-primary/30 fill-primary/10" 
          />
        </div>
      ))}
      <style jsx>{`
        @keyframes float-up-optimized {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          100% {
            transform: translate3d(0, -115vh, 0) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
});
