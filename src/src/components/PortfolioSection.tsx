// PortfolioSection.tsx

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { portfolioProjects } from '../data/portfolioData';
import { PortfolioProject } from '../types';
import {
  Compass,
  Box,
  Home,
  Layers,
  Eye,
  MapPin,
  Filter,
  Tag,
  Download,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { trackEvent } from '../lib/analytics';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectProject
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeTag, setActiveTag] = useState<string>('all');
  const [generatingPDF, setGeneratingPDF] = useState(false);

  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Dynamically update SEO page title and meta description
  useEffect(() => {
    const categoryLabels: Record<string, string> = {
      all: 'All Architectural Projects',
      '2d-floorplan': '2D Floor Plans & CAD Blueprints',
      '3d-render': 'Photorealistic 3D House Elevation Renders',
      bungalow: 'Modern Luxury Bungalow Designs',
      sketchup: 'SketchUp 3D BIM Models',
    };

    const categoryDescriptions: Record<string, string> = {
      all: 'Explore our complete portfolio of permit-ready 2D floor plans, photorealistic 3D house renders, luxury modern bungalows, and SketchUp BIM models by AV Architect.',

      '2d-floorplan':
        'Browse custom permit-ready 2D CAD floor plans, structural layouts, and Vastu-compliant house blueprints designed by AV Architect starting at ₹3,000.',

      '3d-render':
        'Discover photorealistic 3D house renders, modern exterior elevations, luxury interior visualization, and V-Ray lighting walkthroughs starting at ₹6,000.',

      bungalow:
        'View modern luxury bungalow architectural designs, single & double-floor villa elevations, and contemporary courtyard layouts in Hisar, Haryana.',

      sketchup:
        'Explore structured SketchUp 3D house models, BIM building components, and detailed 3D architectural visualization files by AV Architect.',
    };

    const tagSuffix =
      activeTag !== 'all' ? ` (${activeTag} Style)` : '';

    const categoryName =
      categoryLabels[activeCategory] || 'Architectural Projects';

    const newTitle =
      `AV Architect - ${categoryName}${tagSuffix} | Hisar, India`;

    const baseDesc =
      categoryDescriptions[activeCategory] ||
      categoryDescriptions.all;

    const newDesc =
      activeTag !== 'all'
        ? `Filter results for ${activeTag} architectural style: ${baseDesc}`
        : baseDesc;

    document.title = newTitle;

    const metaDesc = document.querySelector(
      'meta[name="description"]'
    );

    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    }
  }, [activeCategory, activeTag]);

  const categories = [
    {
      id: 'all',
      label: 'All Projects',
      icon: Filter
    },
    {
      id: '2d-floorplan',
      label: '2D Floor Plans',
      icon: Compass
    },
    {
      id: '3d-render',
      label: '3D House Renders',
      icon: Box
    },
    {
      id: 'bungalow',
      label: 'Luxury Bungalows',
      icon: Home
    },
    {
      id: 'sketchup',
      label: 'SketchUp Models',
      icon: Layers
    }
  ];

  const tagFilters = [
    { id: 'all', label: 'All Styles' },
    { id: 'Luxury', label: 'Luxury' },
    { id: 'Modern', label: 'Modern' },
    { id: 'Minimalist', label: 'Minimalist' },
    { id: 'Vastu', label: 'Vastu' },
    { id: 'Scandinavian', label: 'Scandinavian' },
    { id: 'Urban', label: 'Urban' }
  ];

  const filteredProjects = portfolioProjects.filter((p) => {
    const matchesCategory =
      activeCategory === 'all' ||
      p.category === activeCategory;

    const matchesTag =
      activeTag === 'all' ||
      (p.tags && p.tags.includes(activeTag)) ||
      p.style
        .toLowerCase()
        .includes(activeTag.toLowerCase());

    return matchesCategory && matchesTag;
  });

  const handleDownloadPDFBrochure = () => {
    setGeneratingPDF(true);

    const categoryName =
      categories.find((c) => c.id === activeCategory)?.label ||
      'All Projects';

    const tagLabel =
      activeTag !== 'all'
        ? ` (${activeTag} Style)`
        : '';

    trackEvent(
      'download_pdf_brochure',
      'Portfolio',
      `${categoryName}${tagLabel}`
    );

    const printWindow = window.open('', '_blank');

    if (!printWindow) {
      alert(
        'Please allow popups to view and print/download the PDF portfolio brochure.'
      );

      setGeneratingPDF(false);
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>
            AV Architect - Portfolio Catalog Brochure (${categoryName})
          </title>

          <style>
            @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap');

            body {
              font-family: 'Plus Jakarta Sans', sans-serif;
              color: #1a1a1a;
              margin: 0;
              padding: 24px;
              background-color: #fff;
            }

            .header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              border-bottom: 2px solid #A8895B;
              padding-bottom: 16px;
              margin-bottom: 24px;
            }

            .brand h1 {
              font-family: 'Playfair Display', serif;
              margin: 0;
              font-size: 26px;
              color: #1a1a1a;
            }

            .brand span {
              color: #A8895B;
            }

            .contact-info {
              text-align: right;
              font-size: 11px;
              color: #555;
              line-height: 1.5;
            }

            .brochure-title {
              text-align: center;
              margin-bottom: 24px;
              background: #faf7f2;
              padding: 16px;
              border-radius: 8px;
              border: 1px solid #e8dec8;
            }

            .brochure-title h2 {
              margin: 0;
              font-size: 20px;
              color: #1a1a1a;
              font-family: 'Playfair Display', serif;
            }

            .brochure-title p {
              margin: 4px 0 0 0;
              font-size: 12px;
              color: #666;
            }

            .projects-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
            }

            .project-card {
              border: 1px solid #e5e7eb;
              border-radius: 10px;
              overflow: hidden;
              page-break-inside: avoid;
            }

            .project-img {
              width: 100%;
              height: 190px;
              object-fit: cover;
            }

            .project-body {
              padding: 14px;
            }

            .project-title {
              font-family: 'Playfair Display', serif;
              font-size: 16px;
              margin: 0 0 4px 0;
              color: #1a1a1a;
            }

            .project-meta {
              font-size: 11px;
              color: #A8895B;
              font-weight: 600;
              margin-bottom: 8px;
            }

            .project-desc {
              font-size: 11px;
              color: #4b5563;
              margin-bottom: 10px;
              line-height: 1.4;
            }

            .specs-list {
              font-size: 10px;
              color: #374151;
              background: #f9fafb;
              padding: 8px 10px;
              border-radius: 6px;
              margin: 0;
              list-style: none;
            }

            .specs-list li {
              margin-bottom: 3px;
            }

            .footer-notes {
              margin-top: 30px;
              padding-top: 16px;
              border-top: 1px solid #e5e7eb;
              display: flex;
              justify-content: space-between;
              font-size: 10px;
              color: #71717a;
            }

            @media print {
              body {
                padding: 0;
              }

              .no-print {
                display: none;
              }
            }
          </style>
        </head>

        <body>

          <div
            class="no-print"
            style="margin-bottom: 16px; text-align: right;"
          >
            <button
              onclick="window.print()"
              style="
                background: #A8895B;
                color: black;
                border: none;
                padding: 10px 20px;
                font-weight: bold;
                border-radius: 6px;
                cursor: pointer;
                font-size: 13px;
              "
            >
              🖨️ Save as PDF / Print Brochure
            </button>
          </div>

          <div class="header">
            <div class="brand">
              <h1>
                AV <span>ARCHITECT</span>
              </h1>

              <div
                style="
                  font-size: 11px;
                  color: #666;
                  font-weight: 600;
                  margin-top: 2px;
                "
              >
                2D Floor Plans & 3D House Design Studio
              </div>
            </div>

            <div class="contact-info">
              <div>
                <strong>Architect:</strong> Vijay Jangra
              </div>

              <div>
                <strong>Phone/WhatsApp:</strong> +91 90538 54135
              </div>

              <div>
                <strong>Email:</strong> jajay8125@gmail.com
              </div>

              <div>
                <strong>Studio Location:</strong>
                Hisar, Haryana, India
                (Worldwide Remote CAD Services)
              </div>
            </div>
          </div>

          <div class="brochure-title">
            <h2>DESIGN PORTFOLIO CATALOG</h2>

            <p>
              Filtered Category:
              <strong>${categoryName}</strong>
              ${tagLabel}
              |
              ${filteredProjects.length}
              Signature Project(s)
            </p>
          </div>

          <div class="projects-grid">

            ${filteredProjects
              .map(
                (p) => `
                  <div class="project-card">

                    <img
                      src="${p.image3D}"
                      class="project-img"
                      alt="${p.title}"
                    />

                    <div class="project-body">

                      <div class="project-title">
                        ${p.title}
                      </div>

                      <div class="project-meta">
                        ${p.location}
                        &bull;
                        ${p.areaSqFt} Sq. Ft.
                        &bull;
                        ${p.style}
                      </div>

                      <div class="project-desc">
                        ${p.subtitle}
                      </div>

                      <ul class="specs-list">

                        ${
                          p.bedrooms
                            ? `
                              <li>
                                &bull;
                                <strong>Layout:</strong>
                                ${p.bedrooms} BHK
                                (${p.bathrooms || ''} Baths)
                                &bull;
                                ${p.floors || 1} Story
                              </li>
                            `
                            : ''
                        }

                        <li>
                          &bull;
                          <strong>Software:</strong>
                          ${p.softwareUsed.join(', ')}
                        </li>

                        <li>
                          &bull;
                          <strong>Standard:</strong>
                          100% Permit-Ready CAD & Vastu Compliant
                        </li>

                      </ul>

                    </div>
                  </div>
                `
              )
              .join('')}

          </div>

          <div class="footer-notes">
            <div>
              &copy;
              ${new Date().getFullYear()}
              AV Architect Studio.
              All Rights Reserved.
            </div>

            <div>
              Direct Consultation:
              +91 90538 54135
            </div>
          </div>

          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 600);
            };
          </script>

        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();

    setGeneratingPDF(false);
  };

  return (
    <section
      id="portfolio"
      className="py-24 bg-[#F5F1E8] border-t border-[#D6CCBB] relative text-[#1C1C1A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">

          <span className="text-[#A8895B] font-sans text-xs font-semibold px-3.5 py-1 rounded-full bg-[#A8895B]/10 border border-[#A8895B]/30 uppercase tracking-widest">
            Architectural Portfolio
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1C1A] mt-4 tracking-tight">
            Explore Signature{' '}
            <span className="text-[#A8895B] italic font-serif">
              Bento Projects
            </span>
          </h2>

          <p className="mt-4 text-[#6F6A60] text-base sm:text-lg font-light leading-relaxed">
            Filter through our catalog of precision{' '}
            <strong className="font-medium text-[#1C1C1A]">
              2D blueprints
            </strong>
            , photorealistic{' '}
            <strong className="font-medium text-[#1C1C1A]">
              3D exterior & interior renders
            </strong>
            , modern{' '}
            <strong className="font-medium text-[#1C1C1A]">
              bungalows
            </strong>
            , and BIM-structured{' '}
            <strong className="font-medium text-[#1C1C1A]">
              SketchUp models
            </strong>
            .
          </p>
        </div>

        {/* Filter Controls */}
        <div className="space-y-4 mb-12">

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">

            {categories.map((cat) => {
              const IconComponent = cat.icon;
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    trackEvent(
                      'filter_category',
                      'Portfolio',
                      cat.label
                    );

                    setActiveCategory(cat.id);
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all uppercase tracking-wider ${
                    isActive
                      ? 'bg-[#A8895B] text-black shadow-lg shadow-[#A8895B]/10 scale-105'
                      : 'bg-[#EDE6D8] text-[#6F6A60] hover:text-[#1C1C1A] border border-[#D6CCBB]'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{cat.label}</span>
                </button>
              );
            })}

          </div>

          {/* Style Filters + PDF */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#D6CCBB]/60 max-w-5xl mx-auto">

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">

              <span className="text-xs text-[#6F6A60] font-mono flex items-center gap-1 mr-1">
                <Tag className="w-3.5 h-3.5 text-[#A8895B]" />
                Filter by Style:
              </span>

              {tagFilters.map((tag) => {
                const isActive = activeTag === tag.id;

                return (
                  <button
                    key={tag.id}
                    onClick={() => {
                      trackEvent(
                        'filter_style_tag',
                        'Portfolio',
                        tag.label
                      );

                      setActiveTag(tag.id);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-[#A8895B]/20 text-[#A8895B] border border-[#A8895B]/80 font-bold scale-105'
                        : 'bg-[#F5F1E8] text-[#6F6A60] hover:text-[#1C1C1A] border border-[#D6CCBB] hover:border-[#A8895B]/40'
                    }`}
                  >
                    #{tag.label}
                  </button>
                );
              })}

            </div>

            {/* Download PDF */}
            <button
              onClick={handleDownloadPDFBrochure}
              disabled={generatingPDF}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EDE6D8] hover:bg-[#A8895B] text-[#A8895B] hover:text-black border border-[#A8895B]/40 transition-all text-xs font-bold uppercase tracking-wider shadow-md shrink-0 group"
              title="Save selected category projects as a printable PDF brochure"
            >
              <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />

              <span>
                {generatingPDF
                  ? 'Generating Brochure...'
                  : 'Download PDF Portfolio'}
              </span>
            </button>

          </div>
        </div>

        {/* Projects Bento Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-[#EDE6D8] rounded-2xl border border-[#D6CCBB] max-w-lg mx-auto">

            <Filter className="w-10 h-10 text-[#A8895B] mx-auto mb-3" />

            <h3 className="text-lg font-serif font-bold text-[#1C1C1A]">
              No Matching Projects Found
            </h3>

            <p className="text-xs text-[#6F6A60] mt-1 mb-4 font-light">
              Try resetting your category or style tag filters.
            </p>

            <button
              onClick={() => {
                setActiveCategory('all');
                setActiveTag('all');
              }}
              className="px-4 py-2 rounded-xl bg-[#A8895B] text-black text-xs font-bold uppercase tracking-wider"
            >
              Reset All Filters
            </button>

          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  margin: '-50px'
                }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.1,
                  ease: 'easeOut'
                }}
                onClick={() => onSelectProject(project)}
                className={`bg-[#EDE6D8] rounded-2xl border border-[#D6CCBB] hover:border-[#A8895B]/60 overflow-hidden cursor-pointer group transition-all duration-300 flex flex-col hover:-translate-y-1 ${
                  idx === 0
                    ? 'md:col-span-2 lg:col-span-2'
                    : ''
                }`}
              >

                {/* Project Image */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-[#E7DFD1]">

                  <img
                    src={project.image3D}
                    alt={project.title}
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomImage(project.image3D);
                      setZoomLevel(1);
                    }}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-100"
                  />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">

                    <span className="px-3 py-1 bg-[#1C1C1A] text-[#A8895B] text-[9px] uppercase tracking-widest rounded-full font-bold border border-[#A8895B]/30">
                      {project.category
                        .toUpperCase()
                        .replace('-', ' ')}
                    </span>

                    {project.image2D && (
                      <span className="px-2.5 py-0.5 rounded bg-[#A8895B]/20 text-[#A8895B] text-[10px] font-mono border border-[#A8895B]/40">
                        2D Layout + 3D
                      </span>
                    )}

                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-[#1C1C1A]/40">

                    <span className="px-5 py-2.5 rounded-xl bg-[#A8895B] text-black font-bold text-xs uppercase tracking-wider shadow-xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Eye className="w-4 h-4" />
                      <span>
                        Inspect Design & Floor Plan
                      </span>
                    </span>

                  </div>
                </div>

                {/* Card Specs Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">

                  <div>

                    <div className="flex items-center gap-1.5 text-xs text-[#6F6A60] mb-1">
                      <MapPin className="w-3.5 h-3.5 text-[#A8895B]" />
                      <span>{project.location}</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1C1A] group-hover:text-[#A8895B] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs text-[#6F6A60] mt-1.5 line-clamp-2 font-light">
                      {project.subtitle}
                    </p>

                    {/* Tags */}
                    {project.tags && (
                      <div className="flex flex-wrap gap-1.5 mt-3">

                        {project.tags.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveTag(t);
                            }}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                              activeTag === t
                                ? 'bg-[#A8895B] text-black font-bold'
                                : 'bg-[#F5F1E8] text-[#A8895B] border border-[#D6CCBB] hover:border-[#A8895B]/50'
                            }`}
                          >
                            #{t}
                          </span>
                        ))}

                      </div>
                    )}

                  </div>

                  <div className="pt-4 border-t border-[#D6CCBB] flex items-center justify-between text-xs text-[#1C1C1A]">

                    <span className="font-bold text-[#A8895B] font-serif text-sm sm:text-base">
                      {project.areaSqFt} Sq. Ft.
                    </span>

                    <span className="px-3 py-1 rounded-md bg-[#F5F1E8] border border-[#D6CCBB] text-[11px] text-[#6F6A60] uppercase tracking-wider font-mono">
                      {project.style}
                    </span>

                  </div>

                </div>
              </motion.div>
            ))}

          </div>
        )}

      </div>

      {/* Fullscreen Image Zoom Modal */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-[9999] bg-[#1C1C1A]/90 flex items-center justify-center p-4"
          onClick={() => {
            setZoomImage(null);
            setZoomLevel(1);
          }}
        >

          {/* Close Button */}
          <button
            onClick={() => {
              setZoomImage(null);
              setZoomLevel(1);
            }}
            className="absolute top-5 right-5 z-50 w-10 h-10 rounded-full bg-[#EDE6D8] border border-[#A8895B]/50 text-[#1C1C1A] flex items-center justify-center hover:bg-[#A8895B] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Zoom Controls */}
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-[#EDE6D8] border border-[#A8895B]/40 rounded-xl p-2"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              onClick={() =>
                setZoomLevel((z) =>
                  Math.max(0.5, z - 0.25)
                )
              }
              className="w-10 h-10 rounded-lg bg-[#F5F1E8] text-[#1C1C1A] hover:bg-[#A8895B] hover:text-black flex items-center justify-center"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5" />
            </button>

            <span className="text-[#1C1C1A] text-xs font-mono min-w-[55px] text-center">
              {Math.round(zoomLevel * 100)}%
            </span>

            <button
              onClick={() =>
                setZoomLevel((z) =>
                  Math.min(4, z + 0.25)
                )
              }
              className="w-10 h-10 rounded-lg bg-[#F5F1E8] text-[#1C1C1A] hover:bg-[#A8895B] hover:text-black flex items-center justify-center"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                const link = document.createElement('a');

                link.href = zoomImage;
                link.download =
                  'AV-Architect-Portfolio-Image.jpg';

                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="h-10 px-3 rounded-lg bg-[#A8895B] text-black hover:bg-[#B99B6B] flex items-center justify-center gap-2 font-bold text-xs"
              title="Download Image"
            >
              <Download className="w-4 h-4" />
              Download
            </button>

          </div>

          {/* Large Image */}
          <div
            className="max-w-[95vw] max-h-[85vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomImage}
              alt="Portfolio Preview"
              style={{
                width: `${zoomLevel * 100}%`,
                maxWidth: 'none',
                height: 'auto'
              }}
              className="block object-contain transition-all duration-200"
            />
          </div>

        </div>
      )}

    </section>
  );
};