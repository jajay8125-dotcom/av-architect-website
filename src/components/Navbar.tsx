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

export const Navbar: React.FC<NavbarProps> = ({
  onOpenConsultation,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = [
        'home',
        'about',
        'services',
        'portfolio',
        'estimator',
        'testimonials',
        'contact',
      ];

      const scrollPos = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);

        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (
            scrollPos >= top &&
            scrollPos < top + height
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact Us', id: 'contact' },
  ];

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
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-9 h-9 bg-[#A8895B] flex items-center justify-center font-serif text-white font-bold text-sm rounded-md group-hover:scale-105 transition-transform shadow-md">
            AV
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#1C1C1A] uppercase drop-shadow-sm">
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

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-widest">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`py-1 font-semibold transition-all relative ${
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

        {/* Desktop CTA Buttons */}
        <div className="hidden sm:flex items-center gap-3">

          {/* Social Media Header Bar */}
          <div className="hidden xl:flex items-center gap-2 mr-2 border-r border-[#A8895B]/30 pr-3 text-[#4F4B45]">

            {/* WhatsApp */}
            <a
              href="https://wa.me/919053854135"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-600 transition-colors"
              title="WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </a>

            {/* Phone */}
            <a
              href="tel:+919053854135"
              className="hover:text-[#8A6B3F] transition-colors"
              title="Direct Phone"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Phone Button */}
          <a
            href="tel:+919053854135"
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#3F3C37] hover:text-[#1C1C1A] transition-colors border border-[#A8895B]/35 rounded-xl hover:border-[#A8895B]/70 bg-[#F5F1E8]/55 backdrop-blur-md"
          >
            <Phone className="w-3.5 h-3.5 text-[#A8895B]" />

            <span className="hidden md:inline">
              +91 9053854135
            </span>
          </a>

          {/* Consultation Button */}
          <button
            onClick={onOpenConsultation}
            className="px-5 py-2 bg-[#F5F1E8]/25 backdrop-blur-md border border-[#A8895B] text-[#8A6B3F] text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#A8895B] hover:text-white transition-all flex items-center gap-2 shadow-sm"
          >
            <Sparkles className="w-3 h-3" />

            <span>
              Consultation
            </span>
          </button>
          {/* Admin Login Button */}
          <a
            href="/admin/feedback"
            className="px-4 py-2 bg-[#1C1C1A] text-[#F5F1E8] border border-[#A8895B] text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#A8895B] hover:text-white transition-all shadow-sm"
          >
            Admin Login
          </a>
        </div>

        {/* Mobile Menu */}
        <div className="flex lg:hidden items-center gap-2">

          {/* Mobile Quote Button */}
          <button
            onClick={onOpenConsultation}
            className="sm:hidden px-3 py-1.5 text-xs font-bold text-white bg-[#A8895B] rounded-md shadow-sm"
          >
            Quote
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() =>
              setMobileMenuOpen(!mobileMenuOpen)
            }
            className="p-2 text-[#1C1C1A] hover:text-[#8A6B3F] bg-[#F5F1E8]/50 backdrop-blur-md border border-[#A8895B]/25 rounded-lg focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F5F1E8]/90 border-b border-[#A8895B]/30 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 mt-2 shadow-xl">

          {/* Navigation Links */}
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-lg text-sm font-semibold transition-colors ${
                activeSection === link.id
                  ? 'bg-[#A8895B]/10 text-[#8A6B3F] border border-[#A8895B]/40'
                  : 'text-[#3F3C37] hover:bg-[#EDE6D8] hover:text-[#1C1C1A]'
              }`}
            >
              <span>
                {link.name}
              </span>

              <ChevronRight className="w-4 h-4 text-[#A8895B]" />
            </button>
          ))}

          {/* Mobile Admin Login */}
          <a
            href="/admin/feedback"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center py-3 mt-3 bg-[#1C1C1A] text-[#F5F1E8] border border-[#A8895B] rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-[#A8895B] transition-colors"
          >
            Admin Login
          </a>

          {/* Mobile Social Links */}
          <div className="pt-3 pb-2 flex items-center justify-around border-t border-[#A8895B]/25 text-[#4F4B45]">

            {/* Call */}
            <a
              href="tel:+919053854135"
              className="flex items-center gap-1.5 text-xs font-medium hover:text-[#1C1C1A]"
            >
              <Phone className="w-4 h-4 text-[#A8895B]" />

              <span>
                Call
              </span>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919053854135"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium hover:text-emerald-600"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />

              <span>
                WhatsApp
              </span>
            </a>
          </div>

          {/* Mobile Consultation */}
          <div className="pt-2 flex flex-col gap-2">

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 font-semibold text-white bg-[#A8895B] rounded-lg text-sm shadow-md hover:bg-[#B99B6B] transition-colors"
            >
              <Sparkles className="w-4 h-4" />

              <span>
                Book Consultation
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};