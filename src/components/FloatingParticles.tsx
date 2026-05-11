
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
    // High-performance particle count for mobile
    const newParticles: Particle[] = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 6 + 4,
      duration: Math.random() * 15 + 15,
      delay: Math.random() * -30,
      opacity: Math.random() * 0.12 + 0.05,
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
            animation: `float-up-gpu ${p.duration}s linear infinite ${p.delay}s`,
            willChange: 'transform',
          }}
        >
          <Heart 
            size={p.size} 
            className="text-primary/30 fill-primary/10" 
          />
        </div>
      ))}
      <style jsx>{`
        @keyframes float-up-gpu {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          100% {
            transform: translate3d(0, -120vh, 0) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
});
