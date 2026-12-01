import React from 'react';
import { Phone, MessageSquare, Sparkles } from 'lucide-react';

interface MobileActionBarProps {
  onOpenConsultation: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({ onOpenConsultation }) => {
  return (
    <aside aria-label="Quick Contact Actions" className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-[#0A0A0A]/95 dark:bg-[#0A0A0A]/95 border-t border-[#2A2A2A] px-3 py-2 backdrop-blur-xl shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      <div className="grid grid-cols-3 gap-2">
        {/* Direct Phone Call Button for Mobile Users */}
        <a
          href="tel:+919053854135"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-slate-200 active:bg-[#C5A059] active:text-black transition-all text-center"
        >
          <Phone className="w-4 h-4 text-[#C5A059] mb-1" />
          <span className="text-[10px] font-semibold tracking-wider uppercase">Call Now</span>
        </a>

        {/* Direct WhatsApp Chat Button */}
        <a
          href="https://wa.me/919053854135?text=Hi%20AV%20Architect,%20I%20want%20to%20inquire%20about%202D%20floor%20plans%20and%203D%20house%20design."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-400 active:bg-emerald-600 active:text-black transition-all text-center"
        >
          <MessageSquare className="w-4 h-4 text-emerald-400 mb-1" />
          <span className="text-[10px] font-semibold tracking-wider uppercase">WhatsApp</span>
        </a>

        {/* Book Consultation Button */}
        <button
          onClick={onOpenConsultation}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#C5A059] text-black font-bold active:bg-[#d6b26a] transition-all text-center shadow-md"
        >
          <Sparkles className="w-4 h-4 text-black mb-1" />
          <span className="text-[10px] font-bold tracking-wider uppercase">Get Quote</span>
        </button>
      </div>
    </aside>
  );
};
