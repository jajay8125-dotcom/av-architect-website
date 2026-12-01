import React from 'react';
import { Building2, Phone, Mail, MapPin, Clock, ShieldCheck, MessageSquare, Instagram, Linkedin, Youtube, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  const seoKeywords = [
    '2D Floor Plans',
    '3D House Design',
    'Bungalow Architect',
    'SketchUp 3D Modeling',
    'Permit-Ready Blueprints',
    'Vastu Compliant House Plans',
    '3D Exterior Elevation',
    'Photorealistic 3D Renders',
    'Duplex House Layouts',
    'CAD Architectural Drafting'
  ];

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#2A2A2A] text-[#A1A1AA] pt-16 pb-20 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand & Mission Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#C5A059] flex items-center justify-center text-black font-bold">
                <Building2 className="w-5 h-5 text-black" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                AV <span className="text-[#C5A059] font-sans text-xs uppercase tracking-widest">ARCHITECT</span>
              </span>
            </div>
            
            <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-sm font-light">
              Premier luxury architectural design studio specializing in millimetric 2D floor plans, photorealistic 3D house renders, modern bungalow architecture, and structured SketchUp BIM models.
            </p>

            {/* Social Media Links */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://wa.me/919053854135"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-emerald-400 hover:bg-emerald-500 hover:text-black transition-all"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="tel:+919053854135"
                className="w-8 h-8 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all"
                title="Direct Phone Call"
                aria-label="Direct Phone Call"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:jajay8125@gmail.com"
                className="w-8 h-8 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#A1A1AA] hover:bg-white hover:text-black transition-all"
                title="Email Studio"
                aria-label="Email Studio"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-pink-400 hover:bg-pink-500 hover:text-white transition-all"
                title="Instagram Portfolio"
                aria-label="Instagram Portfolio"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition-all"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 flex items-center gap-3 text-xs text-[#A1A1AA]">
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>100% Permit-Ready CAD & BIM Standard Compliant</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-3">
              Core Navigation
            </h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#home" className="hover:text-[#C5A059] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#C5A059] transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-[#C5A059] transition-colors">3D Portfolio</a></li>
              <li><a href="#estimator" className="hover:text-[#C5A059] transition-colors">AI Cost Estimator</a></li>
              <li><a href="#testimonials" className="hover:text-[#C5A059] transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-[#C5A059] transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Core Services Column */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-3">
              Architectural Services
            </h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#services" className="hover:text-[#C5A059] transition-colors">2D Architectural Floor Plans</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition-colors">3D House Interior & Exterior</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition-colors">Luxury Bungalow Designs</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition-colors">SketchUp 3D Modeling</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition-colors">Vastu Solar Orientation Plans</a></li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-3">
              Studio Contact
            </h4>
            <ul className="space-y-2.5 text-xs text-[#A1A1AA] font-light">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <a href="tel:+919053854135" className="hover:text-white transition-colors">+91 9053854135</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                <a href="mailto:jajay8125@gmail.com" className="hover:text-white transition-colors">jajay8125@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Freelancer (Hisar City, Haryana, India)</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Mon-Sat: 9 AM - 7 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* SEO Keyword Cloud for Search Engine Optimization */}
        <div className="pt-8 border-t border-[#2A2A2A]">
          <span className="text-[10px] font-semibold text-[#A1A1AA] uppercase tracking-wider block mb-2">
            SEO Architectural Keywords & Services Directory:
          </span>
          <div className="flex flex-wrap gap-2 text-[11px] text-[#A1A1AA]">
            {seoKeywords.map((tag, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A]">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-6 border-t border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light">
          <p>© {new Date().getFullYear()} AV Architect. All rights reserved. Freelance House Design, 2D Blueprints & 3D Modeling (Hisar).</p>
          <div className="flex items-center gap-4 text-[#A1A1AA]">
            <span className="hover:text-[#C5A059] cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-[#C5A059] cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-[#C5A059] cursor-pointer">Permit Licensing</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
