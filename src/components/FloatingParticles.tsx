
"use client";

import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  type: 'star' | 'heart' | 'glow';
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * (i % 5 === 0 ? 15 : 4) + 2,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * -20,
      type: i % 10 === 0 ? 'heart' : i % 4 === 0 ? 'glow' : 'star',
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: 0,
            animation: `float-particle ${p.duration}s linear infinite ${p.delay}s`,
          }}
        >
          {p.type === 'heart' ? (
            <Heart 
              size={p.size} 
              className="text-primary fill-primary/40 blur-[1px]" 
              style={{ filter: 'drop-shadow(0 0 10px rgba(13,68,250,0.8))' }}
            />
          ) : p.type === 'glow' ? (
            <div 
              className="rounded-full bg-secondary/30 blur-xl" 
              style={{ width: p.size * 5, height: p.size * 5 }} 
            />
          ) : (
            <div 
              className="rounded-full bg-white blur-[1px]" 
              style={{ width: p.size, height: p.size }} 
            />
          )}
        </div>
      ))}
      <style jsx>{`
        @keyframes float-particle {
          0% {
            transform: translateY(110vh) translateX(0) scale(1);
            opacity: 0;
          }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% {
            transform: translateY(-10vh) translateX(${Math.random() * 100 - 50}px) scale(0.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
