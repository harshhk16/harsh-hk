"use client";

import React from 'react';
import { Heart, Sparkles, Star, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';

type Tab = 'home' | 'heart' | 'sukoon' | 'only_you';

interface NavigationProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const tabs = [
  { id: 'home', label: 'Love', icon: Heart },
  { id: 'heart', label: 'My Heart', icon: Sparkles },
  { id: 'sukoon', label: 'Sukoon', icon: Moon },
  { id: 'only_you', label: 'Only You', icon: Star },
] as const;

export function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="glass-nav rounded-full px-8 py-4 flex items-center gap-8 sm:gap-12 pointer-events-auto transition-all duration-700 hover:scale-[1.02]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={cn(
                "flex flex-col items-center gap-1.5 group relative outline-none transition-all duration-500",
                isActive ? "text-primary scale-110" : "text-black/40 hover:text-black/80"
              )}
            >
              <div className={cn(
                "p-2 rounded-full transition-all duration-500",
                isActive ? "bg-primary/10 shadow-[0_0_20px_rgba(13,148,255,0.2)]" : "group-hover:bg-black/5"
              )}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] sm:text-[11px]">
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute -bottom-1 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_rgba(13,148,255,0.8)]" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}