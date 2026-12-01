import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

import heroBungalow from '../assets/images/hero_classical_bungalow_render_1785311395340.jpg';

interface HeroProps {
  onExplorePortfolio: () => void;
  onOpenConsultation: () => void;
}

const WA_URL =
  'https://wa.me/919053854135?text=Hi%20AV%20Architect,%20I%20want%20to%20discuss%20my%20house%20plan.';

const prices = [
  { label: '2D floor plan', value: 'from ₹3,000' },
  { label: '3D elevation', value: 'from ₹6,500' },
  { label: 'Complete package', value: 'from ₹49,999' },
];

export const Hero: React.FC<HeroProps> = ({
  onExplorePortfolio,
  onOpenConsultation,
}) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end bg-[#0A0A0A] text-[#F3EEE3] overflow-hidden"
    >
      <img
        src={heroBungalow}
        alt="3D elevation of a classical bungalow designed by AV Architect"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]/25" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-40 pb-14 sm:pb-20">
        <div className="max-w-2xl">
          <p className="text-[#C5A059] text-sm sm:text-base font-medium mb-5">
            AV Architect, Hisar, Haryana
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.05] text-white">
            Your home, planned before a single brick is laid
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#D8D2C4] leading-relaxed max-w-xl">
            2D floor plans, 3D front elevations and interiors for homes, villas
            and cafes. Vastu-aware layouts, clear drawings, quick delivery.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C5A059] hover:bg-[#D4B06A] text-black font-semibold px-7 py-3.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>

            <button
              type="button"
              onClick={onExplorePortfolio}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A059]/70 hover:bg-[#C5A059]/10 text-[#F3EEE3] font-medium px-7 py-3.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See our projects
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <dl className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#C5A059]/25 border border-[#C5A059]/25 rounded-xl overflow-hidden max-w-3xl">
          {prices.map((price) => (
            <div
              key={price.label}
              className="bg-[#0A0A0A]/85 backdrop-blur px-6 py-5"
            >
              <dt className="text-sm text-[#A9A395]">{price.label}</dt>
              <dd className="mt-1 font-serif text-2xl text-[#C5A059]">
                {price.value}
              </dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={onOpenConsultation}
          className="mt-6 text-sm text-[#D8D2C4] underline underline-offset-4 decoration-[#C5A059]/60 hover:text-white"
        >
          Prefer a form? Send your plot details
        </button>
      </div>
    </section>
  );
};