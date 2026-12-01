import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Cpu, Compass, Box, CheckCircle2, Award, Zap, Building2, ChevronDown, HelpCircle } from 'lucide-react';

import sketchupModel from '../assets/images/sketchup_3d_model_house_1785303117544.jpg';
import house3DRender from '../assets/images/house_3d_render_modern_1785303100431.jpg';

export const AboutSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const processSteps = [
    {
      step: '01',
      title: 'Consultation & Site Analysis',
      description: 'We analyze your plot dimensions, sun path, facing direction, local building bylaws, and lifestyle requirements to define the design brief.'
    },
    {
      step: '02',
      title: '2D Floor Plan Blueprinting',
      description: 'We engineer precise 2D layouts optimizing room circulation, ventilation, electrical/plumbing points, and Vastu orientation with zero space waste.'
    },
    {
      step: '03',
      title: '3D SketchUp & Raytraced Render',
      description: 'We model a detailed 3D SketchUp digital twin of your house, applying photorealistic textures, materials, landscaping, and daylighting raytracing.'
    },
    {
      step: '04',
      title: 'Permit Set & Technical Export',
      description: 'You receive permit-ready PDF blueprints, high-resolution 4K 3D renders, and editable DWG/SKP CAD working files for direct site execution.'
    }
  ];

  const faqData = [
    {
      question: "What is the typical turnaround timeline for a 2D floor plan & 3D render?",
      answer: "Initial 2D floor plan concepts are delivered within 48 to 72 hours. Once the 2D layout is approved, photorealistic 3D interior/exterior elevation renders and SketchUp digital twin models take an additional 3 to 5 business days."
    },
    {
      question: "How are project architectural fees and design costs calculated?",
      answer: "Design fees are transparently structured based on plot size (built-up sq ft) and chosen service depth. 2D floor plans are priced affordably per square foot, while complete 3D visualization and BIM packages include full material specifications and revision cycles."
    },
    {
      question: "Are your 2D blueprints permit-ready for municipal authority approval?",
      answer: "Yes. All our 2D architectural floor plans and working drawings strictly comply with local building bylaws, setback regulations, room dimension standards, structural grid norms, and Vastu solar orientation rules."
    },
    {
      question: "Can I request modifications or layout revisions during design?",
      answer: "We offer dedicated revision cycles with every project. You can refine room arrangements, window positions, balcony sizes, and structural layout options until the blueprints perfectly align with your vision."
    },
    {
      question: "What file formats do I receive upon final delivery?",
      answer: "You receive high-resolution printable PDF blueprint sets, editable AutoCAD (.DWG) vector files, 3D SketchUp (.SKP) source models, and 4K photorealistic 3D render image packages (.PNG/.JPG)."
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#F5F1E8] border-t border-[#D6CCBB] relative text-[#1C1C1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#A8895B] font-sans text-xs font-semibold px-3.5 py-1 rounded-full bg-[#A8895B]/10 border border-[#A8895B]/30 uppercase tracking-widest">
            About AV Architect
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1C1A] mt-4 tracking-tight">
            Elevating Residential Architecture Through <span className="text-[#A8895B] italic font-serif">Precision & Artistry</span>
          </h2>
          <p className="mt-4 text-[#6F6A60] text-base sm:text-lg font-light leading-relaxed">
            At AV Architect, we bridge the gap between architectural imagination and physical construction. We craft tailored <strong className="font-medium text-[#1C1C1A]">2D Floor Plans</strong>, photorealistic <strong className="font-medium text-[#1C1C1A]">3D House Renders</strong>, signature <strong className="font-medium text-[#1C1C1A]">Bungalow Layouts</strong>, and structured <strong className="font-medium text-[#1C1C1A]">SketchUp Models</strong>.
          </p>
        </div>

        {/* Bento Grid Story & Visual Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-16">
          
          {/* Main Info Bento Box */}
          <div className="lg:col-span-7 bg-[#EDE6D8] border border-[#D6CCBB] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-[#A8895B] font-bold mb-1">Our Heritage</div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1C1A]">
                Why Homeowners & Builders Trust Our Studio
              </h3>
              <p className="text-[#6F6A60] text-sm mt-3 leading-relaxed font-light">
                Every house starts with a line on paper. Our studio specializes in turning plot dimensions into optimized living environments. We utilize CAD, SketchUp Pro, V-Ray, and Lumion to deliver designs contractors execute with complete confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] hover:border-[#A8895B]/50 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#A8895B]/10 flex items-center justify-center text-[#A8895B] mb-2">
                  <Compass className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1C1C1A] text-xs uppercase tracking-wider">Vastu & Climatic Solar Zoning</h4>
                <p className="text-[#6F6A60] text-[11px] mt-1">Harmonized entry, kitchen, and bed placements according to solar pathing.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] hover:border-[#A8895B]/50 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#A8895B]/10 flex items-center justify-center text-[#A8895B] mb-2">
                  <Box className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1C1C1A] text-xs uppercase tracking-wider">SketchUp 3D Digital Twin</h4>
                <p className="text-[#6F6A60] text-[11px] mt-1">Full 3D model with clean components ready for rendering or millwork specs.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] hover:border-[#A8895B]/50 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#A8895B]/10 flex items-center justify-center text-[#A8895B] mb-2">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1C1C1A] text-xs uppercase tracking-wider">100% Permit & Bylaw Ready</h4>
                <p className="text-[#6F6A60] text-[11px] mt-1">Formatted layouts complying with municipal structural approval norms.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] hover:border-[#A8895B]/50 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#A8895B]/10 flex items-center justify-center text-[#A8895B] mb-2">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1C1C1A] text-xs uppercase tracking-wider">Rapid 72h Turnaround</h4>
                <p className="text-[#6F6A60] text-[11px] mt-1">Receive initial 2D floor plans within 72 hours with dedicated revisions.</p>
              </div>
            </div>
          </div>

          {/* Visual Bento Showcase Card */}
          <div className="lg:col-span-5 bg-[#E7DFD1] border border-[#D6CCBB] rounded-2xl relative overflow-hidden flex flex-col justify-end group min-h-[380px]">
            <img
              src={house3DRender}
              alt="3D House Interior Visualization"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-100"
            />
            
            <div className="relative z-10 p-6 sm:p-8">
              <span className="px-3 py-1 bg-[#A8895B] text-[#F5F1E8] text-[9px] uppercase tracking-widest rounded-full font-bold mb-2 inline-block border border-[#A8895B]/30">
                Featured 3D Render
              </span>
              <h3 className="text-2xl font-serif text-[#1C1C1A] font-bold">Bungalow Estate Visualization</h3>
              <p className="text-xs text-[#6F6A60] mt-1 font-light">Photorealistic raytracing showcasing materials, daylighting, and luxury finishes.</p>
            </div>
          </div>

        </div>

        {/* 4-Step Process Bento Grid Section */}
        <div className="mt-16 pt-12 border-t border-[#D6CCBB]">
          <div className="flex justify-between items-end mb-8 flex-wrap gap-4">
            <div>
              <span className="text-[#A8895B] text-xs uppercase tracking-widest font-bold">Expertise & Workflow</span>
              <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[#1C1C1A] mt-1">
                Streamlined 4-Step Workflow
              </h3>
            </div>
            <p className="text-[#6F6A60] text-xs max-w-sm">From initial plot sketch to construction-ready architectural drawings.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((p, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                className="p-6 rounded-2xl bg-[#EDE6D8] border border-[#D6CCBB] hover:border-[#A8895B]/50 transition-all hover:-translate-y-1 relative flex flex-col justify-between"
              >
                <div>
                  <div className="text-xl font-serif font-bold text-[#A8895B] mb-3 flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#A8895B]/10 border border-[#A8895B]/30 font-mono">STEP</span>
                    <span>{p.step}</span>
                  </div>
                  <h4 className="text-base font-bold text-[#1C1C1A] font-serif mb-2 uppercase tracking-wide">
                    {p.title}
                  </h4>
                  <p className="text-[#6F6A60] text-xs leading-relaxed font-light">
                    {p.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion Section */}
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
              Clear answers regarding design turnaround times, project cost calculations, revisions, and permit deliverables.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-3">
            {faqData.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`bg-[#EDE6D8] border transition-all duration-300 rounded-2xl overflow-hidden ${
                    isOpen ? 'border-[#A8895B]/60 shadow-lg shadow-[#A8895B]/5' : 'border-[#D6CCBB] hover:border-[#A8895B]/30'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none group"
                  >
                    <span className="font-serif text-sm sm:text-base font-bold text-[#1C1C1A] group-hover:text-[#A8895B] transition-colors flex items-start gap-3">
                      <span className="text-xs text-[#A8895B] font-mono mt-0.5">0{idx + 1}.</span>
                      <span>{faq.question}</span>
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#F5F1E8] border border-[#D6CCBB] flex items-center justify-center shrink-0">
                      <ChevronDown
                        className={`w-4 h-4 text-[#A8895B] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#6F6A60] leading-relaxed font-light border-t border-[#D6CCBB]/40 animate-in fade-in slide-in-from-top-1 duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
