import React, { useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export const FloatingWhatsApp: React.FC = () => {
  const [openTooltip, setOpenTooltip] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const contactElement = document.getElementById('contact');
    if (!contactElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasInteracted) {
            setOpenTooltip(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(contactElement);

    return () => {
      observer.disconnect();
    };
  }, [hasInteracted]);

  const handleToggle = () => {
    setHasInteracted(true);
    setOpenTooltip((prev) => !prev);
  };

  const handleClose = () => {
    setHasInteracted(true);
    setOpenTooltip(false);
  };

  const defaultMessage = encodeURIComponent(
    'Hi AV Architect! I would like to inquire about 2D Floor Plans and 3D House Designs for my plot.'
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Popover Quick Card */}
      {openTooltip && (
        <div className="mb-3 w-72 bg-[#1A1A1A] border border-emerald-500/40 rounded-2xl p-4 shadow-2xl backdrop-blur-md text-[#E5E7EB] animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center justify-between pb-2 border-b border-[#2A2A2A]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-bold text-xs text-emerald-400 uppercase tracking-wider">Online Architect</span>
            </div>
            <button
              onClick={handleClose}
              className="text-[#A1A1AA] hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#A1A1AA] my-3 leading-relaxed font-light">
            Need an urgent 2D floor plan or 3D house elevation quote? We reply on WhatsApp in minutes!
          </p>

          <a
            href={`https://wa.me/919053854135?text=${defaultMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setHasInteracted(true);
              trackEvent('click_whatsapp', 'Contact', 'Floating Button');
            }}
            className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-xs flex items-center justify-center gap-2 transition-transform shadow-md uppercase tracking-wider"
          >
            <MessageSquare className="w-4 h-4 fill-black text-emerald-600" />
            <span>Start WhatsApp Chat</span>
          </a>
        </div>
      )}

      {/* Floating Circle Button */}
      <button
        onClick={handleToggle}
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-black flex items-center justify-center shadow-xl shadow-emerald-600/30 transition-transform hover:scale-110 active:scale-95 relative group"
        aria-label="WhatsApp Chat"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C5A059] border-2 border-[#0A0A0A]" />
        <MessageSquare className="w-7 h-7 fill-black text-emerald-600" />
      </button>
    </div>
  );
};

