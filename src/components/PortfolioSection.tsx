import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { portfolioProjects } from '../data/portfolioData';
import type { PortfolioProject } from '../types';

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

  // SEO: Set portfolio page metadata.
  // Filters do not create separate indexable pages.
  useEffect(() => {
    const previousTitle = document.title;

    const descriptionMeta = document.querySelector(
      'meta[name="description"]'
    );

    const previousDescription =
      descriptionMeta?.getAttribute('content') || '';

    const portfolioTitle =
      'Architectural Design Portfolio | 2D Floor Plans & 3D Elevations | AV Architect';

    const portfolioDescription =
      'Explore AV Architect portfolio featuring 2D house floor plans, 3D house elevations, bungalow designs, exterior architecture and interior visualization. Based in Hisar, Haryana, India.';

    document.title = portfolioTitle;

    if (descriptionMeta) {
      descriptionMeta.setAttribute(
        'content',
        portfolioDescription
      );
    }

    return () => {
      document.title = previousTitle;

      if (descriptionMeta) {
        descriptionMeta.setAttribute(
          'content',
          previousDescription
        );
      }
    };
  }, []);

  // Close image modal using Escape key.
  useEffect(() => {
    if (!zoomImage) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setZoomImage(null);
        setZoomLevel(1);
      }

      if (event.key === 'ArrowRight') {
        setZoomLevel((z) => Math.min(4, z + 0.25));
      }

      if (event.key === 'ArrowLeft') {
        setZoomLevel((z) => Math.max(0.5, z - 0.25));
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [zoomImage]);

  // Portfolio Categories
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

  // Project Style Filters
  const tagFilters = [
    { id: 'all', label: 'All Styles' },
    { id: 'Luxury', label: 'Luxury' },
    { id: 'Modern', label: 'Modern' },
    { id: 'Minimalist', label: 'Minimalist' },
    { id: 'Vastu', label: 'Vastu' },
    { id: 'Scandinavian', label: 'Scandinavian' },
    { id: 'Urban', label: 'Urban' }
  ];

  // Filter Projects
  const filteredProjects = portfolioProjects.filter((project) => {
    const matchesCategory =
      activeCategory === 'all' ||
      project.category === activeCategory;

    const matchesTag =
      activeTag === 'all' ||
      (project.tags && project.tags.includes(activeTag)) ||
      project.style
        .toLowerCase()
        .includes(activeTag.toLowerCase());

    return matchesCategory && matchesTag;
  });

  // Reset Filters
  const resetFilters = () => {
    setActiveCategory('all');
    setActiveTag('all');

    trackEvent(
      'reset_portfolio_filters',
      'Portfolio',
      'All Projects'
    );
  };

  // Download PDF Portfolio Brochure
  const handleDownloadPDFBrochure = () => {
    setGeneratingPDF(true);

    const categoryName =
      categories.find((category) => category.id === activeCategory)
        ?.label || 'All Projects';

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

    const escapeHTML = (value: unknown) => {
      return String(value ?? '').replace(
        /[&<>"']/g,
        (character) => {
          const entities: Record<string, string> = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
          };

          return entities[character];
        }
      );
    };

    const projectsHTML = filteredProjects
      .map((project) => {
        const imageHTML = project.image3D
          ? `
            <img
              src="${escapeHTML(project.image3D)}"
              class="project-img"
              alt="${escapeHTML(project.title)}"
            />
          `
          : '';

        const bedroomDetails = project.bedrooms
          ? `
            <li>
              <strong>Layout:</strong>
              ${escapeHTML(project.bedrooms)} BHK
              (${escapeHTML(project.bathrooms || 'N/A')} Baths)
              &bull;
              ${escapeHTML(project.floors || 1)} Storey
            </li>
          `
          : '';

        const softwareDetails = project.softwareUsed
          .map((software) => escapeHTML(software))
          .join(', ');

        return `
          <div class="project-card">

            ${imageHTML}

            <div class="project-body">

              <h3 class="project-title">
                ${escapeHTML(project.title)}
              </h3>

              <div class="project-meta">
                ${escapeHTML(project.location)}
                &bull;
                ${escapeHTML(project.areaSqFt)} Sq. Ft.
                &bull;
                ${escapeHTML(project.style)}
              </div>

              <div class="project-desc">
                ${escapeHTML(project.subtitle)}
              </div>

              <ul class="specs-list">

                ${bedroomDetails}

                <li>
                  <strong>Software:</strong>
                  ${softwareDetails}
                </li>

                <li>
                  <strong>Category:</strong>
                  ${escapeHTML(project.category)}
                </li>

              </ul>

            </div>
          </div>
        `;
      })
      .join('');

    const htmlContent = `
      <!DOCTYPE html>

      <html lang="en">

        <head>

          <meta charset="UTF-8" />

          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0"
          />

          <meta
            name="description"
            content="AV Architect architectural design portfolio featuring 2D floor plans and 3D house designs."
          />

          <title>
            AV Architect - Portfolio Catalog Brochure
          </title>

          <style>

            @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap');

            * {
              box-sizing: border-box;
            }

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
              gap: 20px;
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
              line-height: 1.7;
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
              margin: 4px 0 0;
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
              break-inside: avoid;
            }

            .project-img {
              width: 100%;
              height: 190px;
              object-fit: cover;
              display: block;
            }

            .project-body {
              padding: 14px;
            }

            .project-title {
              font-family: 'Playfair Display', serif;
              font-size: 16px;
              margin: 0 0 4px;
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
              line-height: 1.5;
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
              margin-bottom: 4px;
            }

            .footer-notes {
              margin-top: 30px;
              padding-top: 16px;
              border-top: 1px solid #e5e7eb;
              display: flex;
              justify-content: space-between;
              font-size: 10px;
              color: #71717a;
              gap: 12px;
            }

            @media print {

              body {
                padding: 0;
              }

              .no-print {
                display: none !important;
              }

              .project-card {
                break-inside: avoid;
              }

            }

            @media (max-width: 600px) {

              .header {
                flex-direction: column;
                align-items: flex-start;
              }

              .contact-info {
                text-align: left;
              }

              .projects-grid {
                grid-template-columns: 1fr;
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
              Save as PDF / Print Brochure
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
                <strong>Phone/WhatsApp:</strong>
                +91 90538 54135
              </div>

              <div>
                <strong>Email:</strong>
                jajay8125@gmail.com
              </div>

              <div>
                <strong>Studio Location:</strong>
                Hisar, Haryana, India
              </div>

            </div>

          </div>

          <div class="brochure-title">

            <h2>DESIGN PORTFOLIO CATALOG</h2>

            <p>
              Category:
              <strong>${escapeHTML(categoryName)}</strong>
              ${escapeHTML(tagLabel)}
              |
              ${filteredProjects.length}
              Project(s)
            </p>

          </div>

          <div class="projects-grid">

            ${projectsHTML}

          </div>

          <div class="footer-notes">

            <div>
              &copy;
              ${new Date().getFullYear()}
              AV Architect Studio.
              All Rights Reserved.
            </div>

            <div>
              Contact:
              +91 90538 54135
            </div>

          </div>

          <script>

            window.onload = function() {

              const images = Array.from(
                document.images
              );

              Promise.all(
                images.map((image) => {

                  if (image.complete) {
                    return Promise.resolve();
                  }

                  return new Promise((resolve) => {

                    image.onload = resolve;
                    image.onerror = resolve;

                  });

                })
              ).then(() => {

                setTimeout(() => {
                  window.print();
                }, 500);

              });

            };

          </script>

        </body>

      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();

    setGeneratingPDF(false);
  };

  // Open Image Zoom
  const openImageZoom = (
    event: React.MouseEvent,
    image: string
  ) => {
    event.stopPropagation();

    if (!image) return;

    setZoomImage(image);
    setZoomLevel(1);
  };

  // Close Image Zoom
  const closeImageZoom = () => {
    setZoomImage(null);
    setZoomLevel(1);
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="py-24 bg-[#F5F1E8] border-t border-[#D6CCBB] relative text-[#1C1C1A]"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}

        <div className="text-center max-w-3xl mx-auto mb-10">

          <span className="text-[#A8895B] font-sans text-xs font-semibold px-3.5 py-1 rounded-full bg-[#A8895B]/10 border border-[#A8895B]/30 uppercase tracking-widest">
            Architectural Portfolio
          </span>

          <h2
            id="portfolio-heading"
            className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1C1A] mt-4 tracking-tight"
          >
            Explore Our Architectural{' '}
            <span className="text-[#A8895B] italic font-serif">
              Design Projects
            </span>
          </h2>

          <p className="mt-4 text-[#6F6A60] text-base sm:text-lg font-light leading-relaxed">

            Explore our architectural design portfolio featuring{' '}

            <strong className="font-medium text-[#1C1C1A]">
              2D house floor plans
            </strong>
            ,{' '}

            <strong className="font-medium text-[#1C1C1A]">
              3D exterior and interior designs
            </strong>
            ,{' '}

            <strong className="font-medium text-[#1C1C1A]">
              modern bungalow designs
            </strong>
            {' '}and{' '}

            <strong className="font-medium text-[#1C1C1A]">
              SketchUp 3D models
            </strong>
            .

            <br />

            Architectural design services based in Hisar, Haryana, India.

          </p>

        </div>

        {/* Filter Controls */}

        <div className="space-y-4 mb-12">

          {/* Category Filter Tabs */}

          <div className="flex flex-wrap items-center justify-center gap-2">

            {categories.map((category) => {

              const IconComponent = category.icon;

              const isActive =
                activeCategory === category.id;

              return (

                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {

                    trackEvent(
                      'filter_category',
                      'Portfolio',
                      category.label
                    );

                    setActiveCategory(category.id);

                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all uppercase tracking-wider ${
                    isActive
                      ? 'bg-[#A8895B] text-black shadow-lg shadow-[#A8895B]/10 scale-105'
                      : 'bg-[#EDE6D8] text-[#6F6A60] hover:text-[#1C1C1A] border border-[#D6CCBB]'
                  }`}
                >

                  <IconComponent className="w-4 h-4" />

                  <span>{category.label}</span>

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
                    type="button"
                    aria-pressed={isActive}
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
              type="button"
              onClick={handleDownloadPDFBrochure}
              disabled={generatingPDF}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EDE6D8] hover:bg-[#A8895B] text-[#A8895B] hover:text-black border border-[#A8895B]/40 transition-all text-xs font-bold uppercase tracking-wider shadow-md shrink-0 group disabled:opacity-60"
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

        {/* Project Results Information */}

        <div
          className="mb-5 text-xs text-[#6F6A60] text-center"
          aria-live="polite"
        >

          Showing {filteredProjects.length} of {portfolioProjects.length} projects

        </div>

        {/* Projects Grid */}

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
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-[#A8895B] text-black text-xs font-bold uppercase tracking-wider"
            >
              Reset All Filters
            </button>

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredProjects.map((project, idx) => (

              <motion.article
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
                className={`bg-[#EDE6D8] rounded-2xl border border-[#D6CCBB] hover:border-[#A8895B]/60 overflow-hidden group transition-all duration-300 flex flex-col hover:-translate-y-1 ${
                  idx === 0
                    ? 'md:col-span-2 lg:col-span-2'
                    : ''
                }`}
              >

                {/* Project Image */}

                <div className="relative h-64 sm:h-72 overflow-hidden bg-[#E7DFD1]">

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="absolute inset-0 z-10"
                    aria-label={`View details of ${project.title}`}
                  />

                  <img
                    src={project.image3D}
                    alt={`${project.title} - ${project.style} architectural design by AV Architect`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    onClick={(event) => openImageZoom(event, project.image3D)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-100 cursor-zoom-in"
                  />

                  {/* Category Badge */}

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">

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

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-[#1C1C1A]/40 pointer-events-none">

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

                    {/* Project Tags */}

                    {project.tags && project.tags.length > 0 && (

                      <div className="flex flex-wrap gap-1.5 mt-3">

                        {project.tags.map((tag, tagIndex) => (

                          <button
                            key={`${project.id}-${tag}-${tagIndex}`}
                            type="button"
                            onClick={() => {
                              setActiveTag(tag);

                              trackEvent(
                                'filter_style_tag',
                                'Portfolio',
                                tag
                              );
                            }}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                              activeTag === tag
                                ? 'bg-[#A8895B] text-black font-bold'
                                : 'bg-[#F5F1E8] text-[#A8895B] border border-[#D6CCBB] hover:border-[#A8895B]/50'
                            }`}
                          >

                            #{tag}

                          </button>

                        ))}

                      </div>

                    )}

                  </div>

                  {/* Project Information */}

                  <div className="pt-4 border-t border-[#D6CCBB] flex items-center justify-between text-xs text-[#1C1C1A]">

                    <span className="font-bold text-[#A8895B] font-serif text-sm sm:text-base">

                      {project.areaSqFt.toLocaleString('en-IN')} Sq. Ft.

                    </span>

                    <span className="px-3 py-1 rounded-md bg-[#F5F1E8] border border-[#D6CCBB] text-[11px] text-[#6F6A60] uppercase tracking-wider font-mono">

                      {project.style}

                    </span>

                  </div>

                </div>

              </motion.article>

            ))}

          </div>

        )}

      </div>

      {/* Fullscreen Image Zoom Modal */}

      {zoomImage && (

        <div
          className="fixed inset-0 z-[9999] bg-[#1C1C1A]/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio image preview"
          onClick={closeImageZoom}
        >

          {/* Close Button */}

          <button
            type="button"
            onClick={closeImageZoom}
            aria-label="Close image preview"
            className="absolute top-5 right-5 z-50 w-10 h-10 rounded-full bg-[#EDE6D8] border border-[#A8895B]/50 text-[#1C1C1A] flex items-center justify-center hover:bg-[#A8895B] hover:text-black transition-colors"
          >

            <X className="w-5 h-5" />

          </button>

          {/* Zoom Controls */}

          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-[#EDE6D8] border border-[#A8895B]/40 rounded-xl p-2"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              onClick={() =>
                setZoomLevel((zoom) =>
                  Math.max(0.5, zoom - 0.25)
                )
              }
              aria-label="Zoom out"
              className="w-10 h-10 rounded-lg bg-[#F5F1E8] text-[#1C1C1A] hover:bg-[#A8895B] hover:text-black flex items-center justify-center"
              title="Zoom Out"
            >

              <ZoomOut className="w-5 h-5" />

            </button>

            <span className="text-[#1C1C1A] text-xs font-mono min-w-[55px] text-center">

              {Math.round(zoomLevel * 100)}%

            </span>

            <button
              type="button"
              onClick={() =>
                setZoomLevel((zoom) =>
                  Math.min(4, zoom + 0.25)
                )
              }
              aria-label="Zoom in"
              className="w-10 h-10 rounded-lg bg-[#F5F1E8] text-[#1C1C1A] hover:bg-[#A8895B] hover:text-black flex items-center justify-center"
              title="Zoom In"
            >

              <ZoomIn className="w-5 h-5" />

            </button>

            <button
              type="button"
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
            onClick={(event) => event.stopPropagation()}
          >

            <img
              src={zoomImage}
              alt="Enlarged architectural project preview by AV Architect"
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