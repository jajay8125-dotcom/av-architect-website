import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const toggleVisibility = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsVisible(window.scrollY > 300);
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', toggleVisibility, {
      passive: true,
    });

    toggleVisibility();

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="fixed bottom-24 right-6 z-40 p-3 rounded-full bg-[#1A1A1A]/90 text-[#C5A059] border border-[#C5A059]/40 hover:bg-[#C5A059] hover:text-black shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2"
      aria-label="Scroll to top"
      title="Scroll to top"
    >
      <ArrowUp
        className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform"
        aria-hidden="true"
      />
    </button>
  );
};