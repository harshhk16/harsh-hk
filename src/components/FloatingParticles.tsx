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

    let count = 15;
    if (density === 'high') count = 45;
    if (density === 'ultra') count = 120; // Massive heart count for My Heart tab

    const newParticles: Particle[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * (density === 'ultra' ? 24 : 16) + 12, // Larger hearts
      duration: Math.random() * 20 + 15,
      delay: Math.random() * -40,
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
            bottom: '-15%',
            animation: `float-up-gpu ${p.duration}s linear infinite ${p.delay}s`,
            willChange: 'transform, opacity',
            transform: 'translate3d(0,0,0)'
          }}
        >
          <Heart 
            size={p.size} 
            className="text-primary/50 fill-primary/20 drop-shadow-[0_0_12px_rgba(13,148,255,0.4)]" 
          />
        </div>
      ))}
    </div>
  );
});