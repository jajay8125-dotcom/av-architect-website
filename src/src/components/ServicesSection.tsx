import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { servicesData } from '../data/servicesData';
import { ServiceItem } from '../types';

import {
  Compass,
  Box,
  Home,
  Layers,
  CheckCircle2,
  Clock,
  ArrowRight,
  X,
  Sparkles,
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForInquiry: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForInquiry,
}) => {
  const [activeModalService, setActiveModalService] =
    useState<ServiceItem | null>(null);

  // Close modal with Escape key
  useEffect(() => {
    if (!activeModalService) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveModalService(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [activeModalService]);

  const getIcon = (iconName: string) => {
    const iconClass = 'w-6 h-6 text-[#A8895B]';

    switch (iconName) {
      case 'Compass':
        return <Compass className={iconClass} aria-hidden="true" />;

      case 'Box':
        return <Box className={iconClass} aria-hidden="true" />;

      case 'Home':
        return <Home className={iconClass} aria-hidden="true" />;

      case 'Layers':
        return <Layers className={iconClass} aria-hidden="true" />;

      default:
        return <Home className={iconClass} aria-hidden="true" />;
    }
  };

  const handleInquiry = (service: ServiceItem) => {
    setActiveModalService(null);
    onSelectServiceForInquiry(service);
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-24 bg-[#F5F1E8] border-t border-[#D6CCBB] relative text-[#1C1C1A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-[#A8895B] font-sans text-xs font-semibold px-3.5 py-1 rounded-full bg-[#A8895B]/10 border border-[#A8895B]/30 uppercase tracking-widest">
            Architectural Services
          </span>

          <h2
            id="services-heading"
            className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1C1A] mt-4 tracking-tight"
          >
            Architectural Design &{' '}
            <span className="text-[#A8895B] italic">
              3D Visualization Services
            </span>
          </h2>

          <p className="mt-4 text-[#6F6A60] text-base sm:text-lg font-light leading-relaxed">
            Explore our residential architectural services, including{' '}
            <strong className="font-medium text-[#1C1C1A]">
              2D House Floor Plans
            </strong>
            ,{' '}
            <strong className="font-medium text-[#1C1C1A]">
              3D Front Elevation Designs
            </strong>
            , bungalow planning and SketchUp 3D modeling.
            We focus on practical layouts and visually appealing designs.
          </p>

        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {servicesData.map((service, index) => (

            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: 'easeOut',
              }}
              className="bg-[#EDE6D8] rounded-2xl border border-[#D6CCBB] hover:border-[#A8895B]/50 transition-all duration-300 overflow-hidden flex flex-col group"
            >

              {/* Service Image */}
              <div className="relative h-60 overflow-hidden bg-[#E7DFD1]">

                <img
                  src={service.heroImage}
                  alt={`${service.title} - Architectural design by AV Architect`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-4 left-4 p-3 rounded-xl bg-[#F5F1E8]/90 border border-[#D6CCBB] shadow-lg">
                  {getIcon(service.iconName)}
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs font-medium">

                  <span className="px-3 py-1 rounded-full bg-[#1C1C1A] text-[#A8895B] text-[10px] uppercase tracking-widest font-bold border border-[#A8895B]/30">
                    {service.popularFor}
                  </span>

                  <span className="px-2.5 py-1 rounded-md bg-[#F5F1E8]/90 text-[#6F6A60] border border-[#D6CCBB] flex items-center gap-1.5 text-[11px]">
                    <Clock className="w-3 h-3 text-[#A8895B]" />
                    {service.turnaroundTime}
                  </span>

                </div>

              </div>

              {/* Service Information */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">

                <div>

                  <h3 className="font-serif text-2xl font-bold text-[#1C1C1A] group-hover:text-[#A8895B] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-[#A8895B] font-mono mt-1 uppercase tracking-wider">
                    {service.tagline}
                  </p>

                  <p className="text-[#6F6A60] text-xs sm:text-sm mt-3 leading-relaxed font-light">
                    {service.shortDescription}
                  </p>

                  {/* Deliverables */}
                  <div className="mt-4 pt-4 border-t border-[#D6CCBB] space-y-2">

                    <span className="text-[10px] font-bold text-[#6F6A60] uppercase tracking-widest block">
                      Key Deliverables
                    </span>

                    {service.deliverables.slice(0, 3).map((item, idx) => (

                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-[#1C1C1A]"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#A8895B] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />

                        <span>{item}</span>
                      </div>

                    ))}

                  </div>

                </div>

                {/* Service Actions */}
                <div className="pt-4 border-t border-[#D6CCBB] flex items-center justify-between gap-3 flex-wrap">

                  <div>
                    <span className="text-[9px] text-[#6F6A60] uppercase tracking-widest block">
                      Starting From
                    </span>

                    <span className="text-xl font-bold text-[#A8895B] font-serif">
                      {service.startingPrice}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">

                    <button
                      type="button"
                      onClick={() => setActiveModalService(service)}
                      aria-label={`View details for ${service.title}`}
                      className="px-3.5 py-2 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] hover:border-[#A8895B]/40 text-[#1C1C1A] text-xs font-semibold transition-colors uppercase tracking-wider"
                    >
                      Details
                    </button>

                    <button
                      type="button"
                      onClick={() => handleInquiry(service)}
                      className="px-4 py-2 rounded-xl bg-[#A8895B] hover:bg-[#B99B6B] text-[#F5F1E8] text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-md"
                    >
                      <span>Inquire</span>

                      <ArrowRight
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      />
                    </button>

                  </div>

                </div>

              </div>

            </motion.article>

          ))}

        </div>

      </div>

      {/* Service Detail Modal */}
      {activeModalService && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveModalService(null);
            }
          }}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-heading"
            className="bg-[#EDE6D8] border border-[#D6CCBB] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl text-[#1C1C1A]"
          >

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveModalService(null)}
              aria-label="Close service details"
              className="absolute top-4 right-4 p-2 text-[#6F6A60] hover:text-[#1C1C1A] rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Heading */}
            <div className="flex items-center gap-3 mb-4 pr-10">

              <div className="p-3 rounded-xl bg-[#A8895B]/10 border border-[#A8895B]/30 text-[#A8895B]">
                {getIcon(activeModalService.iconName)}
              </div>

              <div>

                <h3
                  id="service-modal-heading"
                  className="font-serif text-2xl font-bold text-[#1C1C1A]"
                >
                  {activeModalService.title}
                </h3>

                <p className="text-xs text-[#A8895B] font-mono uppercase tracking-wider">
                  {activeModalService.tagline}
                </p>

              </div>

            </div>

            {/* Modal Image */}
            <img
              src={activeModalService.heroImage}
              alt={`${activeModalService.title} - AV Architect service`}
              loading="lazy"
              decoding="async"
              className="w-full h-52 object-cover rounded-xl border border-[#D6CCBB] mb-6"
            />

            {/* Modal Description */}
            <div className="space-y-4 text-sm text-[#6F6A60] font-light leading-relaxed">

              <p>{activeModalService.fullDescription}</p>

              {/* Deliverables */}
              <div className="p-4 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] space-y-2">

                <h4 className="font-bold text-[#A8895B] text-xs uppercase tracking-widest">
                  Project Deliverables
                </h4>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1C1C1A]">

                  {activeModalService.deliverables.map((item, index) => (

                    <li key={index} className="flex items-start gap-2">

                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#A8895B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />

                      <span>{item}</span>

                    </li>

                  ))}

                </ul>

              </div>

              {/* Price and Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">

                <div className="p-3.5 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB]">

                  <span className="text-[#6F6A60] block mb-1">
                    Turnaround Time
                  </span>

                  <span className="font-bold text-[#1C1C1A] flex items-center gap-1.5">

                    <Clock className="w-3.5 h-3.5 text-[#A8895B]" />

                    {activeModalService.turnaroundTime}

                  </span>

                </div>

                <div className="p-3.5 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB]">

                  <span className="text-[#6F6A60] block mb-1">
                    Starting Price
                  </span>

                  <span className="font-bold text-[#A8895B] font-serif text-base">
                    {activeModalService.startingPrice}
                  </span>

                </div>

              </div>

            </div>

            {/* Modal Actions */}
            <div className="mt-6 pt-4 border-t border-[#D6CCBB] flex items-center justify-end gap-3 flex-wrap">

              <button
                type="button"
                onClick={() => setActiveModalService(null)}
                className="px-4 py-2.5 text-xs text-[#6F6A60] hover:text-[#1C1C1A] uppercase tracking-wider"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => handleInquiry(activeModalService)}
                className="px-5 py-2.5 rounded-xl bg-[#A8895B] hover:bg-[#B99B6B] text-[#F5F1E8] font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg"
              >
                <Sparkles className="w-4 h-4" />

                <span>Get Quote</span>

              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
};