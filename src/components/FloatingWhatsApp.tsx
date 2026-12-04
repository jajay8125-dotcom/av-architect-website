import React, { useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export const FloatingWhatsApp: React.FC = () => {
  const [openTooltip, setOpenTooltip] = useState(false);

  // Close popup with Escape key
  useEffect(() => {
    if (!openTooltip) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenTooltip(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openTooltip]);

  // Toggle popup and track WhatsApp icon clicks
  const handleToggle = () => {
    const willOpen = !openTooltip;

    if (willOpen) {
      trackEvent(
        'whatsapp_widget_open',
        'Contact',
        'Floating WhatsApp Icon'
      );
    }

    setOpenTooltip(willOpen);
  };

  // Close popup
  const handleClose = () => {
    setOpenTooltip(false);
  };

  const defaultMessage = encodeURIComponent(
    'Hi AV Architect! I would like to inquire about 2D Floor Plans and 3D House Designs for my plot.'
  );

  const whatsappUrl = `https://wa.me/919053854135?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">

      {/* WHATSAPP QUICK CARD */}
      {openTooltip && (
        <div
          className="mb-3 w-[min(18rem,calc(100vw-2rem))] bg-[#1A1A1A] border border-emerald-500/40 rounded-2xl p-4 shadow-2xl text-[#E5E7EB] animate-in fade-in slide-in-from-bottom-2"
          role="dialog"
          aria-label="WhatsApp contact information"
        >
          {/* HEADER */}
          <div className="flex items-center justify-between pb-2 border-b border-[#2A2A2A]">

            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />

              <span className="font-bold text-xs text-emerald-400 uppercase tracking-wider">
                AV Architect
              </span>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="text-[#A1A1AA] hover:text-white p-1 rounded-lg transition-colors"
              aria-label="Close WhatsApp message"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* MESSAGE */}
          <p className="text-xs text-[#A1A1AA] my-3 leading-relaxed">
            Need a 2D floor plan, 3D house elevation or interior design?
            Contact AV Architect directly on WhatsApp.
          </p>

          {/* WHATSAPP LINK */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setOpenTooltip(false);

              trackEvent(
                'click_whatsapp',
                'Contact',
                'Floating WhatsApp Button'
              );
            }}
            className="w-full py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md uppercase tracking-wider"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Start WhatsApp Chat</span>
          </a>
        </div>
      )}

      {/* FLOATING WHATSAPP BUTTON */}
      <button
        type="button"
        onClick={handleToggle}
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-black flex items-center justify-center shadow-xl shadow-emerald-600/30 transition-transform hover:scale-110 active:scale-95 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        aria-label={
          openTooltip
            ? 'Close WhatsApp options'
            : 'Open WhatsApp options'
        }
        aria-expanded={openTooltip}
        aria-haspopup="dialog"
      >
        <span
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C5A059] border-2 border-[#0A0A0A]"
          aria-hidden="true"
        />

        <MessageSquare className="w-7 h-7" aria-hidden="true" />
      </button>
    </div>
  );
};