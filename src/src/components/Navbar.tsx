import React, { useState, useEffect } from 'react';
import {
  Phone,
  MessageSquare,
  Menu,
  X,
  Sparkles,
  ChevronRight,
} from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
}

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Services', id: 'services' },
  { name: 'Portfolio', id: 'portfolio' },
  { name: 'Testimonials', id: 'testimonials' },
  { name: 'Contact Us', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenConsultation,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40);

        const scrollPosition = window.scrollY + 120;

        let currentSection = 'home';

        navLinks.forEach((link) => {
          const element = document.getElementById(link.id);

          if (element && scrollPosition >= element.offsetTop) {
            currentSection = link.id;
          }
        });

        setActiveSection(currentSection);
        ticking = false;
      });
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const handleConsultation = () => {
    setMobileMenuOpen(false);
    onOpenConsultation();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F5F1E8]/75 backdrop-blur-xl border-b border-[#A8895B]/30 py-3 shadow-lg shadow-black/5'
          : 'bg-[#F5F1E8]/45 backdrop-blur-md border-b border-[#A8895B]/20 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            scrollToSection('home');
          }}
          aria-label="AV Architect - Home"
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 bg-[#A8895B] flex items-center justify-center font-serif text-white font-bold text-sm rounded-md group-hover:scale-105 transition-transform shadow-md">
            AV
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#1C1C1A] uppercase">
                AV
              </span>

              <span className="text-[#8A6B3F] font-sans text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#F5F1E8]/70 border border-[#A8895B]/40 uppercase tracking-widest">
                Architect
              </span>
            </div>

            <p className="text-[9px] tracking-widest text-[#4F4B45] uppercase font-sans font-medium">
              2D Floor Plans & 3D House Design
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-widest"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`py-1 font-semibold transition-all ${
                  isActive
                    ? 'text-[#8A6B3F] border-b-2 border-[#A8895B]'
                    : 'text-[#3F3C37] hover:text-[#8A6B3F]'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden sm:flex items-center gap-3">

          <div className="hidden xl:flex items-center gap-2 mr-2 border-r border-[#A8895B]/30 pr-3 text-[#4F4B45]">

            <a
              href="https://wa.me/919053854135"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact AV Architect on WhatsApp"
              title="WhatsApp"
              className="hover:text-emerald-600 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </a>

            <a
              href="tel:+919053854135"
              aria-label="Call AV Architect"
              title="Direct Phone"
              className="hover:text-[#8A6B3F] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
          </div>

          <a
            href="tel:+919053854135"
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#3F3C37] hover:text-[#1C1C1A] transition-colors border border-[#A8895B]/35 rounded-xl hover:border-[#A8895B]/70 bg-[#F5F1E8]/55 backdrop-blur-md"
          >
            <Phone className="w-3.5 h-3.5 text-[#A8895B]" />

            <span className="hidden md:inline">
              +91 9053854135
            </span>
          </a>

          <button
            onClick={handleConsultation}
            className="px-5 py-2 bg-[#F5F1E8]/25 backdrop-blur-md border border-[#A8895B] text-[#8A6B3F] text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#A8895B] hover:text-white transition-all flex items-center gap-2 shadow-sm"
          >
            <Sparkles className="w-3 h-3" />
            Consultation
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">

          <button
            onClick={handleConsultation}
            className="sm:hidden px-3 py-1.5 text-xs font-bold text-white bg-[#A8895B] rounded-md shadow-sm"
          >
            Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((previous) => !previous)}
            className="p-2 text-[#1C1C1A] hover:text-[#8A6B3F] bg-[#F5F1E8]/50 backdrop-blur-md border border-[#A8895B]/25 rounded-lg"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#F5F1E8]/95 border-b border-[#A8895B]/30 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 mt-2 shadow-xl"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              aria-current={
                activeSection === link.id ? 'location' : undefined
              }
              className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-lg text-sm font-semibold transition-colors ${
                activeSection === link.id
                  ? 'bg-[#A8895B]/10 text-[#8A6B3F] border border-[#A8895B]/40'
                  : 'text-[#3F3C37] hover:bg-[#EDE6D8] hover:text-[#1C1C1A]'
              }`}
            >
              <span>{link.name}</span>
              <ChevronRight className="w-4 h-4 text-[#A8895B]" />
            </button>
          ))}

          {/* Mobile Contact Links */}
          <div className="pt-3 pb-2 flex items-center justify-around border-t border-[#A8895B]/25 text-[#4F4B45]">

            <a
              href="tel:+919053854135"
              className="flex items-center gap-1.5 text-xs font-medium hover:text-[#1C1C1A]"
            >
              <Phone className="w-4 h-4 text-[#A8895B]" />
              Call
            </a>

            <a
              href="https://wa.me/919053854135"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium hover:text-emerald-600"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              WhatsApp
            </a>
          </div>

          <button
            onClick={handleConsultation}
            className="w-full flex items-center justify-center gap-2 py-3 font-semibold text-white bg-[#A8895B] rounded-lg text-sm shadow-md hover:bg-[#B99B6B] transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            Book Consultation
          </button>
        </nav>
      )}
    </header>
  );
};