
"use client";

import React from 'react';
import { Home, Heart, Sparkles, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type Tab = 'home' | 'heart' | 'sukoon' | 'only_you';

interface NavigationProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const tabs = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'heart', label: 'My Heart', icon: Heart },
  { id: 'sukoon', label: 'Sukoon', icon: Sparkles },
  { id: 'only_you', label: 'Only You', icon: Star },
] as const;

export function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="glass-nav rounded-full px-6 py-3 flex items-center gap-6 sm:gap-10 shadow-2xl pointer-events-auto transition-all duration-500 hover:scale-105">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex flex-col items-center gap-1 group relative outline-none transition-all duration-300",
                isActive ? "text-primary scale-110" : "text-black/60 hover:text-black"
              )}
            >
              <div className={cn(
                "p-2 rounded-full transition-all duration-300",
                isActive ? "bg-primary/10 shadow-[0_0_15px_rgba(13,68,250,0.3)]" : "group-hover:bg-black/5"
              )}>
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest sm:text-xs">
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_#0D44FA]" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
