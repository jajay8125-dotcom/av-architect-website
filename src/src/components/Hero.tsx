import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2, Eye } from 'lucide-react';

import heroBungalow from '../assets/images/hero_classical_bungalow_render_1785311395340.jpg';

interface HeroProps {
  onExplorePortfolio: () => void;
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExplorePortfolio,
  onOpenConsultation,
}) => {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 bg-[#0A0A0A] text-[#E5E7EB] overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={heroBungalow}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-65 brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          <div className="lg:col-span-8 flex flex-col justify-center min-h-[430px] sm:min-h-[500px] py-8 sm:py-12">
            <div className="space-y-6">

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/55 border border-[#C5A059]/70 text-[#C5A059] text-[10px] sm:text-xs font-semibold uppercase tracking-widest shadow-lg">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span>Architectural & 3D Design Studio | Hisar</span>
              </div>

              <div>
                <h1
                  id="hero-heading"
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.9)]"
                >
                  Visionary Living,
                  <span className="block text-[#D6B77A] mt-2">
                    Thoughtfully Designed.
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-white/90 drop-shadow-md">
                  AV Architect provides professional 2D house floor plans,
                  3D front elevation designs, bungalow planning and
                  architectural visualization in Hisar, Haryana.
                  We transform your ideas into functional and elegant spaces.
                </p>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs sm:text-sm text-white/90">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D6B77A]" />
                  2D Floor Plans
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D6B77A]" />
                  3D Elevation
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D6B77A]" />
                  Interior Design
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-3">
                <button
                  type="button"
                  onClick={onExplorePortfolio}
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#C5A059] hover:bg-[#D6B77A] text-black font-bold text-xs sm:text-sm uppercase tracking-wider rounded-lg transition-all shadow-xl hover:-translate-y-1"
                >
                  <Eye className="w-4 h-4" />
                  Explore Our Portfolio
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-black/40 hover:bg-white/10 border border-[#D6B77A]/70 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-lg backdrop-blur-md transition-all"
                >
                  <Sparkles className="w-4 h-4 text-[#D6B77A]" />
                  Get Consultation
                </button>
              </div>

            </div>
          </div>

          <div className="lg:col-span-4 flex items-center">
            <div className="w-full bg-[#C5A059]/85 backdrop-blur-md text-black rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#E4C68D]/70">

              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-full bg-black/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold">
                    Our Philosophy
                  </p>
                  <h2 className="font-serif text-2xl font-bold">
                    Design with Purpose
                  </h2>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-black/90">
                Every home begins with a thoughtful plan. We combine practical
                space planning, architectural details and visual design to
                help bring your ideas to life.
              </p>

              <div className="mt-6 pt-5 border-t border-black/20 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold">2D</p>
                  <p className="text-xs font-medium">Floor Planning</p>
                </div>

                <div>
                  <p className="text-2xl font-bold">3D</p>
                  <p className="text-xs font-medium">Visual Design</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="mt-6 w-full rounded-lg bg-black text-white py-3 px-5 text-sm font-semibold hover:bg-black/80 transition-colors"
              >
                Discuss Your Project
                <ArrowRight className="inline-block w-4 h-4 ml-2" />
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
