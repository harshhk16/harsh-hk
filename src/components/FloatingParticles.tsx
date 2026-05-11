"use client";

import React, { useEffect, useState, memo } from 'react';
import { Heart } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
}

interface FloatingParticlesProps {
  density?: 'normal' | 'high' | 'ultra';
  active?: boolean;
}

export const FloatingParticles = memo(function FloatingParticles({ 
  density = 'normal',
  active = true 
}: FloatingParticlesProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (!active) {
      setParticles([]);
      return;
    }

    let count = 8;
    if (density === 'high') count = 20;
    if (density === 'ultra') count = 45;

    const newParticles: Particle[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * (density === 'ultra' ? 12 : 8) + 4,
      duration: Math.random() * 15 + 15,
      delay: Math.random() * -30,
    }));
    setParticles(newParticles);
    
    return () => setParticles([]);
  }, [density, active]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            bottom: '-10%',
            animation: `float-up-gpu ${p.duration}s linear infinite ${p.delay}s`,
            willChange: 'transform, opacity',
            transform: 'translate3d(0,0,0)'
          }}
        >
          <Heart 
            size={p.size} 
            className="text-primary/30 fill-primary/10 drop-shadow-[0_0_8px_rgba(13,148,255,0.3)]" 
          />
        </div>
      ))}
    </div>
  );
});