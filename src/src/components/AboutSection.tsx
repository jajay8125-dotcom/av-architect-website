import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Compass,
  Box,
  Zap,
  Building2,
  ChevronDown,
  HelpCircle,
  CheckCircle2,
} from 'lucide-react';

import house3DRender from '../assets/images/house_3d_render_modern_1785303100431.jpg';

export const AboutSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq((previous) => previous === index ? null : index);
  };

  const processSteps = [
    {
      step: '01',
      title: 'Consultation & Plot Analysis',
      description:
        'We understand your plot dimensions, facing direction, family requirements, lifestyle preferences and design expectations before starting the project.',
    },
    {
      step: '02',
      title: '2D Floor Plan Design',
      description:
        'We prepare functional 2D floor plans with thoughtful room arrangements, circulation, natural ventilation, daylight and practical space utilization.',
    },
    {
      step: '03',
      title: '3D Modeling & Visualization',
      description:
        'We develop detailed 3D house models using architectural visualization tools, exploring materials, textures, lighting and exterior design possibilities.',
    },
    {
      step: '04',
      title: 'Final Design & Delivery',
      description:
        'After reviewing the design and agreed revisions, we deliver the finalized drawings, renders and other project files included in your selected package.',
    },
  ];

  const faqData = [
    {
      question:
        'How long does it take to prepare a 2D floor plan and 3D render?',
      answer:
        'Project timelines depend on plot size, design complexity, requirements and revisions. We discuss the expected delivery schedule before starting each project.',
    },
    {
      question:
        'How are architectural design fees calculated?',
      answer:
        'Design fees depend on plot dimensions, built-up area, selected services, design complexity and required deliverables. Contact us with your project details for a quotation.',
    },
    {
      question:
        'Can you design a house according to Vastu requirements?',
      answer:
        'Yes. We can consider your preferred Vastu guidelines, plot orientation, room placement and lifestyle requirements while developing the floor plan.',
    },
    {
      question:
        'Can I request modifications to my floor plan or 3D design?',
      answer:
        'Yes. Design modifications can be discussed during the project. The number of revisions and their scope depend on the selected service package.',
    },
    {
      question:
        'What files can I receive after project completion?',
      answer:
        'Available deliverables depend on your selected package. These may include PDF drawings, 2D CAD files, SketchUp models and high-resolution 3D renders.',
    },
  ];

  const features = [
    {
      icon: Compass,
      title: 'Thoughtful Space Planning',
      description:
        'Functional layouts considering room placement, natural light, ventilation and everyday usability.',
    },
    {
      icon: Box,
      title: '3D Architectural Modeling',
      description:
        'Detailed 3D visualization to help you understand the appearance of your proposed building.',
    },
    {
      icon: ShieldCheck,
      title: 'Practical Design Approach',
      description:
        'Design considerations based on project requirements and applicable local building guidelines.',
    },
    {
      icon: Zap,
      title: 'Efficient Design Process',
      description:
        'A structured workflow with clear communication, project updates and agreed delivery timelines.',
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 bg-[#F5F1E8] border-t border-[#D6CCBB] relative text-[#1C1C1A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-[#A8895B] font-sans text-xs font-semibold px-3.5 py-1 rounded-full bg-[#A8895B]/10 border border-[#A8895B]/30 uppercase tracking-widest">
            About AV Architect
          </span>

          <h2
            id="about-heading"
            className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1C1A] mt-4 tracking-tight"
          >
            Elevating Residential Architecture Through{' '}
            <span className="text-[#A8895B] italic">
              Precision & Artistry
            </span>
          </h2>

          <p className="mt-4 text-[#6F6A60] text-base sm:text-lg font-light leading-relaxed">
            AV Architect focuses on transforming architectural ideas into
            thoughtful living spaces. We provide{' '}
            <strong className="font-medium text-[#1C1C1A]">
              2D House Floor Plans
            </strong>
            ,{' '}
            <strong className="font-medium text-[#1C1C1A]">
              3D House Elevation Designs
            </strong>
            , bungalow planning and architectural visualization with
            attention to functionality, aesthetics and detail.
          </p>

        </div>

        {/* About Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-16">

          {/* Main Information */}
          <div className="lg:col-span-7 bg-[#EDE6D8] border border-[#D6CCBB] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">

            <div>

              <div className="text-[10px] uppercase tracking-widest text-[#A8895B] font-bold mb-1">
                Our Approach
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1C1A]">
                Thoughtful Design for Better Living
              </h3>

              <p className="text-[#6F6A60] text-sm mt-3 leading-relaxed font-light">
                Every house starts with an idea. Our approach focuses on
                transforming plot dimensions and individual requirements
                into practical and visually appealing living environments.
                We use architectural design and 3D visualization tools
                to help clients understand their projects before construction.
              </p>

            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">

              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] hover:border-[#A8895B]/50 transition-colors"
                  >

                    <div className="w-8 h-8 rounded-lg bg-[#A8895B]/10 flex items-center justify-center text-[#A8895B] mb-2">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h4 className="font-bold text-[#1C1C1A] text-xs uppercase tracking-wider">
                      {feature.title}
                    </h4>

                    <p className="text-[#6F6A60] text-[11px] mt-1 leading-relaxed">
                      {feature.description}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>

          {/* Visual Showcase */}
          <div className="lg:col-span-5 bg-[#E7DFD1] border border-[#D6CCBB] rounded-2xl relative overflow-hidden flex flex-col justify-end group min-h-[380px]">

            <img
              src={house3DRender}
              alt="Modern residential house 3D architectural visualization by AV Architect"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            <div className="relative z-10 p-6 sm:p-8">

              <span className="px-3 py-1 bg-[#A8895B] text-white text-[9px] uppercase tracking-widest rounded-full font-bold mb-2 inline-block">
                Featured 3D Render
              </span>

              <h3 className="text-2xl font-serif text-white font-bold">
                Residential Architecture Visualization
              </h3>

              <p className="text-xs text-white/85 mt-2 font-light leading-relaxed">
                Explore architectural forms, exterior materials,
                lighting and contemporary residential design.
              </p>

            </div>

          </div>

        </div>

        {/* Design Process */}
        <div className="mt-16 pt-12 border-t border-[#D6CCBB]">

          <div className="flex justify-between items-end mb-8 flex-wrap gap-4">

            <div>

              <span className="text-[#A8895B] text-xs uppercase tracking-widest font-bold">
                Expertise & Workflow
              </span>

              <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[#1C1C1A] mt-1">
                Our Design Process
              </h3>

            </div>

            <p className="text-[#6F6A60] text-xs max-w-sm">
              From understanding your requirements to delivering
              your finalized architectural design.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

            {processSteps.map((process, index) => (

              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                className="p-6 rounded-2xl bg-[#EDE6D8] border border-[#D6CCBB] hover:border-[#A8895B]/50 transition-all hover:-translate-y-1 relative flex flex-col justify-between"
              >

                <div>

                  <div className="text-xl font-serif font-bold text-[#A8895B] mb-3 flex items-center gap-2">

                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#A8895B]/10 border border-[#A8895B]/30 font-mono">
                      STEP
                    </span>

                    <span>{process.step}</span>

                  </div>

                  <h4 className="text-base font-bold text-[#1C1C1A] font-serif mb-2 uppercase tracking-wide">
                    {process.title}
                  </h4>

                  <p className="text-[#6F6A60] text-xs leading-relaxed font-light">
                    {process.description}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

        {/* FAQ Section */}
        <div className="mt-16 pt-12 border-t border-[#D6CCBB]">

          <div className="text-center max-w-2xl mx-auto mb-10">

            <span className="text-[#A8895B] text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-1.5 mb-2">

              <HelpCircle className="w-4 h-4" />

              <span>Client Knowledge Base</span>

            </span>

            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[#1C1C1A] tracking-tight">
              Frequently Asked Questions
            </h3>

            <p className="mt-2 text-[#6F6A60] text-xs sm:text-sm font-light">
              Find answers about architectural services, design costs,
              revisions and project deliverables.
            </p>

          </div>

          <div className="max-w-4xl mx-auto space-y-3">

            {faqData.map((faq, index) => {

              const isOpen = openFaq === index;
              const answerId = `about-faq-answer-${index}`;

              return (

                <div
                  key={index}
                  className={`bg-[#EDE6D8] border transition-all duration-300 rounded-2xl overflow-hidden ${
                    isOpen
                      ? 'border-[#A8895B]/60 shadow-lg shadow-[#A8895B]/5'
                      : 'border-[#D6CCBB] hover:border-[#A8895B]/30'
                  }`}
                >

                  <h4>

                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 group"
                    >

                      <span className="font-serif text-sm sm:text-base font-bold text-[#1C1C1A] group-hover:text-[#A8895B] transition-colors flex items-start gap-3">

                        <span className="text-xs text-[#A8895B] font-mono mt-0.5">
                          0{index + 1}.
                        </span>

                        <span>{faq.question}</span>

                      </span>

                      <div className="w-8 h-8 rounded-full bg-[#F5F1E8] border border-[#D6CCBB] flex items-center justify-center shrink-0">

                        <ChevronDown
                          aria-hidden="true"
                          className={`w-4 h-4 text-[#A8895B] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />

                      </div>

                    </button>

                  </h4>

                  <div
                    id={answerId}
                    hidden={!isOpen}
                    className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#6F6A60] leading-relaxed font-light border-t border-[#D6CCBB]/40"
                  >
                    {faq.answer}
                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </div>
    </section>
  );
};