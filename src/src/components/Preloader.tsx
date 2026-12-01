import React, { useEffect, useState } from 'react';
import { Compass, Sparkles, Building2 } from 'lucide-react';

export const Preloader: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setFadeOut(true), 150);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 25) + 15;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0A] text-[#E5E7EB] transition-opacity duration-500 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Subtle Blueprint Grid */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(#C5A059 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Animated Architectural Compass & Logo */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-2xl bg-[#1A1A1A] border border-[#C5A059]/40 flex items-center justify-center shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#C5A059]/10 via-transparent to-[#C5A059]/5" />
            <Building2 className="w-10 h-10 text-[#C5A059] relative z-10" />
          </div>
          <div className="absolute -inset-2 rounded-3xl border border-[#C5A059]/30 border-dashed animate-blueprint-spin pointer-events-none" />
        </div>

        {/* Brand Name */}
        <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-white uppercase mb-1">
          AV <span className="text-[#C5A059] italic">ARCHITECT</span>
        </h1>
        <p className="text-[10px] tracking-widest text-[#A1A1AA] uppercase font-sans mb-8">
          2D Blueprints & 3D House Design (Hisar)
        </p>

        {/* Blueprint Loading Bar */}
        <div className="w-48 sm:w-64 h-1.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-full overflow-hidden relative mb-3">
          <div
            className="h-full bg-gradient-to-r from-[#C5A059]/80 to-[#C5A059] transition-all duration-200 ease-out rounded-full shadow-[0_0_12px_rgba(197,160,89,0.5)]"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-[#C5A059] font-medium tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          <span>Loading Architectural Assets... {Math.min(progress, 100)}%</span>
        </div>
      </div>
    </div>
  );
};
