import React from 'react';

import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Instagram,
  Linkedin,
  Youtube,
  Facebook,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: '3D Portfolio', href: '#portfolio' },
    { label: 'AI Cost Estimator', href: '#estimator' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact Us', href: '#contact' },
  ];

  const serviceLinks = [
    '2D Architectural Floor Plans',
    '3D House Elevation Design',
    'Interior Design',
    'Luxury Bungalow Designs',
    'SketchUp 3D Modeling',
    'Architectural Visualization',
  ];

  const socialLinks = [
    {
      name: 'WhatsApp',
      href: 'https://wa.me/919053854135',
      icon: MessageSquare,
      color: 'text-emerald-400',
      hover: 'hover:bg-emerald-500 hover:text-black',
    },
    {
      name: 'Phone',
      href: 'tel:+919053854135',
      icon: Phone,
      color: 'text-[#C5A059]',
      hover: 'hover:bg-[#C5A059] hover:text-black',
    },
    {
      name: 'Email',
      href: 'mailto:jajay8125@gmail.com',
      icon: Mail,
      color: 'text-[#A1A1AA]',
      hover: 'hover:bg-white hover:text-black',
    },
  ];

  return (
    <footer
      className="bg-[#0A0A0A] border-t border-[#2A2A2A] text-[#A1A1AA] pt-16 pb-20 sm:pb-12"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Main Footer Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* Brand Column */}

          <div className="lg:col-span-2 space-y-4">

            <a
              href="#home"
              className="flex items-center gap-3 w-fit"
              aria-label="AV Architect Home"
            >

              <div className="w-9 h-9 rounded-lg bg-[#C5A059] flex items-center justify-center text-black">

                <Building2 className="w-5 h-5" />

              </div>

              <span className="font-serif text-2xl font-bold tracking-tight text-white">

                AV{' '}

                <span className="text-[#C5A059] font-sans text-xs uppercase tracking-widest">

                  ARCHITECT

                </span>

              </span>

            </a>

            <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-sm font-light">

              AV Architect provides architectural design and
              visualization services, including 2D house floor
              plans, 3D house elevations, bungalow designs,
              interior concepts and SketchUp 3D modeling.

              Based in Hisar, Haryana, India.

            </p>

            {/* Contact & Social Links */}

            <div className="pt-2 flex items-center gap-3">

              {socialLinks.map((item) => {

                const Icon = item.icon;

                return (

                  <a
                    key={item.name}
                    href={item.href}
                    target={
                      item.href.startsWith('https://')
                        ? '_blank'
                        : undefined
                    }
                    rel={
                      item.href.startsWith('https://')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className={`w-9 h-9 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center ${item.color} ${item.hover} transition-all`}
                    aria-label={item.name}
                    title={item.name}
                  >

                    <Icon className="w-4 h-4" />

                  </a>

                );

              })}

            </div>

          </div>

          {/* Navigation Links */}

          <div>

            <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">

              Quick Navigation

            </h3>

            <ul className="space-y-3 text-xs font-light">

              {navigationLinks.map((item) => (

                <li key={item.label}>

                  <a
                    href={item.href}
                    className="hover:text-[#C5A059] transition-colors"
                  >

                    {item.label}

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">

              Our Services

            </h3>

            <ul className="space-y-3 text-xs font-light">

              {serviceLinks.map((service) => (

                <li key={service}>

                  <a
                    href="#services"
                    className="hover:text-[#C5A059] transition-colors"
                  >

                    {service}

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Contact Details */}

          <div>

            <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">

              Contact Information

            </h3>

            <ul className="space-y-4 text-xs text-[#A1A1AA] font-light">

              {/* Phone */}

              <li className="flex items-start gap-3">

                <Phone className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />

                <div>

                  <span className="block text-white font-semibold mb-1">

                    Phone / WhatsApp

                  </span>

                  <a
                    href="tel:+919053854135"
                    className="hover:text-[#C5A059] transition-colors"
                  >

                    +91 9053854135

                  </a>

                </div>

              </li>

              {/* Email */}

              <li className="flex items-start gap-3">

                <Mail className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />

                <div>

                  <span className="block text-white font-semibold mb-1">

                    Email

                  </span>

                  <a
                    href="mailto:jajay8125@gmail.com"
                    className="hover:text-[#C5A059] transition-colors break-all"
                  >

                    jajay8125@gmail.com

                  </a>

                </div>

              </li>

              {/* Location */}

              <li className="flex items-start gap-3">

                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />

                <div>

                  <span className="block text-white font-semibold mb-1">

                    Location

                  </span>

                  <span>

                    Hisar, Haryana, India

                  </span>

                </div>

              </li>

              {/* Working Hours */}

              <li className="flex items-start gap-3">

                <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />

                <div>

                  <span className="block text-white font-semibold mb-1">

                    Working Hours

                  </span>

                  <span>

                    Mon - Sat: 9 AM - 7 PM IST

                  </span>

                </div>

              </li>

            </ul>

          </div>

        </div>

        {/* Location & Services Information */}

        <div className="pt-8 border-t border-[#2A2A2A]">

          <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">

            Architectural Design Services in Hisar, Haryana

          </h3>

          <p className="text-xs text-[#A1A1AA] leading-relaxed font-light max-w-4xl">

            Explore architectural design services from AV Architect,
            including residential 2D floor plans, house front
            elevation designs, 3D exterior visualization, bungalow
            planning, interior design concepts and SketchUp modeling.
            Contact us to discuss your residential or commercial
            design requirements in Hisar and other locations.

          </p>

        </div>

        {/* Copyright */}

        <div className="pt-6 border-t border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light">

          <p className="text-center sm:text-left">

            © {currentYear} AV Architect. All rights reserved.

          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[#A1A1AA]">

            <a
              href="#home"
              className="hover:text-[#C5A059] transition-colors"
            >

              Back to Top

            </a>

            <span>•</span>

            <a
              href="#contact"
              className="hover:text-[#C5A059] transition-colors"
            >

              Contact

            </a>

            <span>•</span>

            <a
              href="https://wa.me/919053854135"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C5A059] transition-colors"
            >

              WhatsApp

            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};