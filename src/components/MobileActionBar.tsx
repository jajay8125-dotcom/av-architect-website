import React from 'react';
import { Phone, MessageSquare, Sparkles } from 'lucide-react';

interface MobileActionBarProps {
  onOpenConsultation: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({
  onOpenConsultation,
}) => {
  const whatsappMessage = encodeURIComponent(
    'Hi AV Architect, I want to inquire about 2D floor plans and 3D house design.'
  );

  const whatsappUrl = `https://wa.me/919053854135?text=${whatsappMessage}`;

  return (
    <aside
      aria-label="Quick Contact Actions"
      className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-[#0A0A0A]/95 border-t border-[#2A2A2A] px-3 py-2 backdrop-blur-xl shadow-[0_-4px_20px_rgba(0,0,0,0.5)]"
    >
      <div className="grid grid-cols-3 gap-2">

        {/* PHONE CALL BUTTON */}
        <a
          href="tel:+919053854135"
          aria-label="Call AV Architect"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-slate-200 active:bg-[#C5A059] active:text-black transition-all text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
        >
          <Phone
            className="w-4 h-4 text-[#C5A059] mb-1"
            aria-hidden="true"
          />

          <span className="text-[10px] font-semibold tracking-wider uppercase">
            Call Now
          </span>
        </a>

        {/* WHATSAPP BUTTON */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact AV Architect on WhatsApp"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-400 active:bg-emerald-600 active:text-black transition-all text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <MessageSquare
            className="w-4 h-4 text-emerald-400 mb-1"
            aria-hidden="true"
          />

          <span className="text-[10px] font-semibold tracking-wider uppercase">
            WhatsApp
          </span>
        </a>

        {/* GET QUOTE BUTTON */}
        <button
          type="button"
          onClick={onOpenConsultation}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#C5A059] text-black font-bold active:bg-[#d6b26a] transition-all text-center shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Get a project quote"
        >
          <Sparkles
            className="w-4 h-4 text-black mb-1"
            aria-hidden="true"
          />

          <span className="text-[10px] font-bold tracking-wider uppercase">
            Get Quote
          </span>
        </button>

      </div>
    </aside>
  );
};