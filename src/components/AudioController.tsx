
"use client";

import React, { useEffect, useRef } from 'react';

interface AudioControllerProps {
  isPlaying: boolean;
  trackUrl: string | null;
  startTime?: number;
}

export function AudioController({ isPlaying, trackUrl, startTime = 0 }: AudioControllerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current && typeof window !== 'undefined') {
      audioRef.current = new Audio();
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && trackUrl) {
      // For YouTube links, we'd normally need a special player, 
      // but for this implementation we simulate with standard URLs if possible 
      // or just assume we have direct audio links for a premium feel.
      // Since YouTube direct links don't work in HTML5 audio, 
      // we would typically use an IFrame or a library.
      // We will provide a fallback or simulated behavior if direct links aren't available.
      
      const playAudio = async () => {
        try {
          // Reset src if it changed
          if (audio.src !== trackUrl) {
            audio.src = trackUrl;
            audio.currentTime = startTime;
          }
          await audio.play();
        } catch (e) {
          console.warn("Audio playback blocked or failed:", e);
        }
      };
      playAudio();
    } else {
      audio.pause();
    }

    return () => {
      audio.pause();
    };
  }, [isPlaying, trackUrl, startTime]);

  return null;
}
