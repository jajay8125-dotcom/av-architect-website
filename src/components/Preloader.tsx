import React, { useEffect, useState } from 'react';
import { Sparkles, Building2 } from 'lucide-react';

export const Preloader: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const minimumDisplayTime = 700;
    const maximumDisplayTime = 5000;

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startTime;

      setProgress(() => {
        const calculatedProgress = Math.min(
          95,
          Math.floor((elapsed / maximumDisplayTime) * 100)
        );

        return calculatedProgress;
      });

      if (elapsed >= maximumDisplayTime) {
        window.clearInterval(interval);
        setProgress(100);

        setTimeout(() => {
          setFadeOut(true);
        }, 150);

        setTimeout(() => {
          setLoading(false);
        }, 650);
      }
    }, 100);

    const finishEarly = () => {
      const elapsed = Date.now() - startTime;
      const remainingTime = Math.max(
        0,
        minimumDisplayTime - elapsed
      );

      window.clearInterval(interval);

      setTimeout(() => {
        setProgress(100);

        setTimeout(() => {
          setFadeOut(true);
        }, 150);

        setTimeout(() => {
          setLoading(false);
        }, 650);
      }, remainingTime);
    };

    if (document.readyState === 'complete') {
      finishEarly();
    } else {
      window.addEventListener('load', finishEarly, { once: true });
    }

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('load', finishEarly);
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0A] text-[#E5E7EB] transition-opacity duration-500 ${
        fadeOut
          ? 'opacity-0 pointer-events-none'
          : 'opacity-100'
      }`}
      role="status"
      aria-label="Loading AV Architect website"
      aria-live="polite"
    >
      {/* BACKGROUND BLUEPRINT GRID */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(#C5A059 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">

        {/* ARCHITECTURAL LOGO */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-2xl bg-[#1A1A1A] border border-[#C5A059]/40 flex items-center justify-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#C5A059]/10 via-transparent to-[#C5A059]/5" />

            <Building2 className="w-10 h-10 text-[#C5A059] relative z-10" />
          </div>

          <div
            className="absolute -inset-2 rounded-3xl border border-[#C5A059]/30 border-dashed animate-blueprint-spin pointer-events-none motion-reduce:animate-none"
            aria-hidden="true"
          />
        </div>

        {/* BRAND NAME */}
        <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-white uppercase mb-1">
          AV <span className="text-[#C5A059] italic">ARCHITECT</span>
        </h1>

        <p className="text-[10px] tracking-widest text-[#A1A1AA] uppercase font-sans mb-8">
          2D Floor Plans & 3D House Design
        </p>

        {/* LOADING BAR */}
        <div
          className="w-48 sm:w-64 h-1.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-full overflow-hidden relative mb-3"
          role="progressbar"
          aria-valuenow={Math.min(progress, 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Website loading progress"
        >
          <div
            className="h-full bg-gradient-to-r from-[#C5A059]/80 to-[#C5A059] transition-all duration-300 ease-out rounded-full shadow-[0_0_12px_rgba(197,160,89,0.5)]"
            style={{
              width: `${Math.min(progress, 100)}%`,
            }}
          />
        </div>

        {/* LOADING TEXT */}
        <div className="flex items-center gap-2 text-xs text-[#C5A059] font-medium tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 animate-spin motion-reduce:animate-none" />

          <span>
            Loading Website... {Math.min(progress, 100)}%
          </span>
        </div>
      </div>
    </div>
  );
};