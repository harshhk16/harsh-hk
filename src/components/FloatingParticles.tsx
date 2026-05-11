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
  opacity: number;
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 12 + 8,
      duration: Math.random() * 15 + 15,
      delay: Math.random() * -30,
      opacity: Math.random() * 0.3 + 0.1,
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
            top: '110vh',
            opacity: p.opacity,
            animation: `float-up ${p.duration}s linear infinite ${p.delay}s`,
          }}
        >
          <Heart 
            size={p.size} 
            className="text-primary/40 fill-primary/20 blur-[0.5px]" 
            style={{ filter: 'drop-shadow(0 0 5px rgba(13,148,255,0.3))' }}
          />
        </div>
      ))}
      <style jsx>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
          }
          25% {
            transform: translateY(-30vh) translateX(15px) rotate(10deg);
          }
          50% {
            transform: translateY(-60vh) translateX(-15px) rotate(-10deg);
          }
          75% {
            transform: translateY(-90vh) translateX(10px) rotate(5deg);
          }
          100% {
            transform: translateY(-130vh) translateX(0) rotate(0deg);
          }
        }
      `}</style>
    </div>
  );
}