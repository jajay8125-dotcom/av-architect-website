import React, { useState, useRef, useEffect } from 'react';
import type { PortfolioProject } from '../types';

import {
  X,
  CheckCircle2,
  MapPin,
  Maximize2,
  Sparkles,
  ZoomIn,
  ZoomOut,
  Download,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquireProject: (project: PortfolioProject) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquireProject,
}) => {
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [selectedGalleryImage, setSelectedGalleryImage] = useState('');
  const [isImageFullscreen, setIsImageFullscreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const fullscreenRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(
    new Map()
  );

  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  const pinchRef = useRef({
    active: false,
    startDistance: 1,
    startZoom: 1,
  });

  const swipeStartRef = useRef({ x: 0, y: 0 });

  const galleryImages = project?.galleryImages ?? [];

  const currentDisplayedImage =
    viewMode === '2d' && project?.image2D
      ? project.image2D
      : selectedGalleryImage || project?.image3D || '';

  const resetImageZoom = () => {
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
  };

  // Reset project viewer whenever a new project opens
  useEffect(() => {
    if (!project) return;

    setViewMode('3d');
    setSelectedGalleryImage(project.image3D || project.image2D || '');
    setIsImageFullscreen(false);
    resetImageZoom();

    pointersRef.current.clear();
  }, [project]);

  // Lock background scrolling and handle Escape key
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isImageFullscreen) {
          setIsImageFullscreen(false);
          resetImageZoom();
        } else {
          onClose();
        }
      }

      if (isImageFullscreen && event.key === 'ArrowRight') {
        goToGalleryImage('next');
      }

      if (isImageFullscreen && event.key === 'ArrowLeft') {
        goToGalleryImage('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, isImageFullscreen]);

  // Focus close button when modal opens
  useEffect(() => {
    if (project) {
      closeButtonRef.current?.focus();
    }
  }, [project]);

  const getPointerDistance = (): number => {
  const points: { x: number; y: number }[] = Array.from(
    pointersRef.current.values()
  );

  if (points.length < 2) return 0;

  const dx = points[0].x - points[1].x;
  const dy = points[0].y - points[1].y;

  return Math.sqrt(dx * dx + dy * dy);
};

  const goToGalleryImage = (direction: 'next' | 'prev') => {
    if (!galleryImages.length) return;

    const currentIndex = galleryImages.findIndex(
      (img) => img === currentDisplayedImage
    );

    const safeIndex = currentIndex >= 0 ? currentIndex : 0;

    const nextIndex =
      direction === 'next'
        ? (safeIndex + 1) % galleryImages.length
        : (safeIndex - 1 + galleryImages.length) % galleryImages.length;

    setSelectedGalleryImage(galleryImages[nextIndex]);
    setViewMode('3d');
    resetImageZoom();

    pointersRef.current.clear();

    dragRef.current.dragging = false;
    pinchRef.current.active = false;
  };

  // Fullscreen wheel zoom
  useEffect(() => {
    if (!isImageFullscreen) return;

    const viewport = fullscreenRef.current;
    if (!viewport) return;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();

      setZoomLevel((current) =>
        Math.min(
          4,
          Math.max(0.5, current + (event.deltaY < 0 ? 0.15 : -0.15))
        )
      );
    };

    viewport.addEventListener('wheel', handleWheel, {
      passive: false,
    });

    return () => {
      viewport.removeEventListener('wheel', handleWheel);
    };
  }, [isImageFullscreen]);

  const openFullscreen = () => {
    setIsImageFullscreen(true);
    resetImageZoom();
  };

  const closeFullscreen = () => {
    setIsImageFullscreen(false);
    resetImageZoom();

    pointersRef.current.clear();

    dragRef.current.dragging = false;
    pinchRef.current.active = false;
  };

  const downloadImage = () => {
    if (!currentDisplayedImage) return;

    const link = document.createElement('a');

    link.href = currentDisplayedImage;
    link.download = `${project?.title
      .replace(/[^a-z0-9]/gi, '-')
      .toLowerCase() || 'project-image'}.jpg`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1C1C1A] overflow-y-auto"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="bg-[#EDE6D8] border border-[#D6CCBB] rounded-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto relative shadow-2xl text-[#1C1C1A] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        {/* TOP BAR */}
        <div className="p-4 sm:p-6 border-b border-[#D6CCBB] flex items-center justify-between sticky top-0 bg-[#EDE6D8] z-20">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-[#A8895B]/10 text-[#A8895B] border border-[#A8895B]/30 text-xs font-semibold uppercase tracking-wider">
                {project.category.replace('-', ' ')}
              </span>

              <span className="text-xs text-[#6F6A60] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#A8895B]" />
                {project.location}
              </span>
            </div>

            <h2
              id="project-modal-title"
              className="font-serif text-xl sm:text-3xl font-bold text-[#1C1C1A] mt-1"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-2 text-[#6F6A60] hover:text-[#1C1C1A] rounded-xl bg-[#F5F1E8] transition-colors border border-[#D6CCBB] shrink-0"
            aria-label="Close project details"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* MAIN CONTENT */}
        <div className="p-4 sm:p-6 space-y-6 flex-1">

          {/* IMAGE VIEWER */}
          <div className="relative">

            {/* 2D / 3D SWITCH */}
            {project.image2D && (
              <div className="flex items-center justify-center gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('3d');
                    resetImageZoom();
                  }}
                  className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${
                    viewMode === '3d'
                      ? 'bg-[#A8895B] text-black'
                      : 'bg-[#F5F1E8] text-[#6F6A60] border border-[#D6CCBB]'
                  }`}
                >
                  3D VIEW
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setViewMode('2d');
                    resetImageZoom();
                  }}
                  className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${
                    viewMode === '2d'
                      ? 'bg-[#A8895B] text-black'
                      : 'bg-[#F5F1E8] text-[#6F6A60] border border-[#D6CCBB]'
                  }`}
                >
                  2D PLAN
                </button>
              </div>
            )}

            <button
              type="button"
              className="relative h-72 sm:h-[460px] w-full rounded-xl bg-white overflow-hidden select-none cursor-zoom-in flex items-center justify-center border border-[#D6CCBB]"
              onClick={openFullscreen}
              aria-label="Open project image fullscreen"
            >
              {currentDisplayedImage ? (
                <img
                  src={currentDisplayedImage}
                  alt={`${project.title} architectural design`}
                  draggable={false}
                  className="w-full h-full object-contain object-center bg-white"
                />
              ) : (
                <span className="text-sm text-[#6F6A60]">
                  Image not available
                </span>
              )}

              <span className="absolute top-4 right-4 bg-[#1C1C1A]/80 text-white text-[10px] px-3 py-2 rounded-lg flex items-center gap-2 pointer-events-none">
                <Maximize2 className="w-3.5 h-3.5" />
                Click image for fullscreen
              </span>
            </button>
          </div>

          {/* FULLSCREEN VIEWER */}
          {isImageFullscreen && (
            <div
              ref={fullscreenRef}
              className="fixed inset-0 z-[100] bg-[#1C1C1A]/95 flex items-center justify-center overflow-hidden select-none"
              style={{ touchAction: 'none' }}

              onPointerDown={(event) => {
                if ((event.target as HTMLElement).closest('button')) return;

                event.stopPropagation();

                swipeStartRef.current = {
                  x: event.clientX,
                  y: event.clientY,
                };

                pointersRef.current.set(event.pointerId, {
                  x: event.clientX,
                  y: event.clientY,
                });

                if (pointersRef.current.size === 1) {
                  dragRef.current = {
                    dragging: true,
                    lastX: event.clientX,
                    lastY: event.clientY,
                  };

                  event.currentTarget.setPointerCapture(event.pointerId);
                }

                if (pointersRef.current.size === 2) {
                  dragRef.current.dragging = false;

                  const distance = getPointerDistance();

                  pinchRef.current = {
                    active: distance > 0,
                    startDistance: distance || 1,
                    startZoom: zoomLevel,
                  };
                }
              }}

              onPointerMove={(event) => {
                if (!pointersRef.current.has(event.pointerId)) return;

                pointersRef.current.set(event.pointerId, {
                  x: event.clientX,
                  y: event.clientY,
                });

                if (
                  pointersRef.current.size === 2 &&
                  pinchRef.current.active
                ) {
                  const distance = getPointerDistance();

                  if (distance > 0) {
                    setZoomLevel(
                      Math.min(
                        4,
                        Math.max(
                          0.5,
                          pinchRef.current.startZoom *
                            (distance / pinchRef.current.startDistance)
                        )
                      )
                    );
                  }

                  return;
                }

                if (
                  pointersRef.current.size === 1 &&
                  dragRef.current.dragging &&
                  zoomLevel > 1
                ) {
                  const dx = event.clientX - dragRef.current.lastX;
                  const dy = event.clientY - dragRef.current.lastY;

                  setPan((previous) => ({
                    x: previous.x + dx,
                    y: previous.y + dy,
                  }));

                  dragRef.current.lastX = event.clientX;
                  dragRef.current.lastY = event.clientY;
                }
              }}

              onPointerUp={(event) => {
                if ((event.target as HTMLElement).closest('button')) {
                  pointersRef.current.delete(event.pointerId);
                  return;
                }

                const deltaX =
                  event.clientX - swipeStartRef.current.x;

                const deltaY =
                  event.clientY - swipeStartRef.current.y;

                pointersRef.current.delete(event.pointerId);

                if (pinchRef.current.active) {
                  if (pointersRef.current.size === 0) {
                    pinchRef.current.active = false;
                    dragRef.current.dragging = false;
                  }

                  return;
                }

                if (
                  zoomLevel <= 1 &&
                  Math.abs(deltaX) > 60 &&
                  Math.abs(deltaX) > Math.abs(deltaY)
                ) {
                  goToGalleryImage(deltaX < 0 ? 'next' : 'prev');
                  return;
                }

                if (pointersRef.current.size === 0) {
                  dragRef.current.dragging = false;
                }
              }}

              onPointerCancel={(event) => {
                pointersRef.current.delete(event.pointerId);

                if (pointersRef.current.size === 0) {
                  dragRef.current.dragging = false;
                  pinchRef.current.active = false;
                }
              }}

              onDoubleClick={() => {
                if (zoomLevel > 1) {
                  resetImageZoom();
                } else {
                  setZoomLevel(2);
                }
              }}
            >
              <img
                src={currentDisplayedImage}
                alt={`${project.title} fullscreen`}
                draggable={false}
                className="max-w-full max-h-full object-contain pointer-events-none"
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
                  transformOrigin: 'center center',
                }}
              />

              {/* PREVIOUS */}
              <button
                type="button"
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => goToGalleryImage('prev')}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-[200] w-11 h-11 rounded-full bg-white text-[#1C1C1A] flex items-center justify-center shadow-xl"
                aria-label="Previous gallery image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* NEXT */}
              <button
                type="button"
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => goToGalleryImage('next')}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-[200] w-11 h-11 rounded-full bg-white text-[#1C1C1A] flex items-center justify-center shadow-xl"
                aria-label="Next gallery image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* INSTRUCTIONS */}
              <div className="absolute top-5 left-5 z-20 bg-black/75 text-white text-[10px] px-3 py-2 rounded-lg hidden sm:block pointer-events-none">
                Scroll / Pinch to Zoom • Drag to Pan • Double-click to Reset
              </div>

              {/* ZOOM CONTROLS */}
              <div
                className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-[#EDE6D8] border border-[#A8895B]/40 rounded-xl p-2 shadow-2xl"
                onPointerDown={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() =>
                    setZoomLevel((z) => Math.max(0.5, z - 0.25))
                  }
                  className="w-9 h-9 rounded-lg bg-[#F5F1E8] text-[#1C1C1A] flex items-center justify-center"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-5 h-5" />
                </button>

                <span className="text-[#1C1C1A] text-xs font-mono min-w-[50px] text-center">
                  {Math.round(zoomLevel * 100)}%
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setZoomLevel((z) => Math.min(4, z + 0.25))
                  }
                  className="w-9 h-9 rounded-lg bg-[#F5F1E8] text-[#1C1C1A] flex items-center justify-center"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={resetImageZoom}
                  className="px-3 h-9 rounded-lg bg-[#F5F1E8] text-[#1C1C1A] text-xs font-bold"
                >
                  Reset
                </button>

                <button
                  type="button"
                  onClick={downloadImage}
                  className="h-9 px-3 rounded-lg bg-[#A8895B] text-black flex items-center gap-2 font-bold text-xs"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Download</span>
                </button>
              </div>

              {/* CLOSE FULLSCREEN */}
              <button
                type="button"
                onClick={closeFullscreen}
                className="absolute top-5 right-5 z-30 w-11 h-11 rounded-xl bg-white text-[#1C1C1A] flex items-center justify-center shadow-lg"
                aria-label="Close fullscreen image"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          )}

          {/* GALLERY THUMBNAILS */}
          {galleryImages.length > 0 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {galleryImages.map((img, index) => (
                <button
                  key={`${img}-${index}`}
                  type="button"
                  onClick={() => {
                    setViewMode('3d');
                    setSelectedGalleryImage(img);
                    resetImageZoom();
                  }}
                  className={`w-24 h-16 shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedGalleryImage === img && viewMode === '3d'
                      ? 'border-[#A8895B] scale-105 shadow-md shadow-[#A8895B]/20'
                      : 'border-[#D6CCBB]'
                  }`}
                  aria-label={`View gallery image ${index + 1}`}
                  aria-pressed={
                    selectedGalleryImage === img && viewMode === '3d'
                  }
                >
                  <img
                    src={img}
                    alt={`${project.title} gallery view ${index + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* PROJECT SPECIFICATIONS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">

            <div className="p-3.5 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB]">
              <span className="text-[#6F6A60] block mb-0.5 uppercase tracking-wider text-[10px]">
                Project Area
              </span>

              <span className="font-bold text-[#1C1C1A] text-base font-serif">
                {project.areaSqFt} Sq. Ft.
              </span>
            </div>

            {project.bedrooms && (
              <div className="p-3.5 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB]">
                <span className="text-[#6F6A60] block mb-0.5 uppercase tracking-wider text-[10px]">
                  Bedrooms & Baths
                </span>

                <span className="font-bold text-[#1C1C1A] text-base font-serif">
                  {project.bedrooms} BHK / {project.bathrooms ?? '-'} Baths
                </span>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB]">
              <span className="text-[#6F6A60] block mb-0.5 uppercase tracking-wider text-[10px]">
                Architectural Style
              </span>

              <span className="font-bold text-[#A8895B] text-sm">
                {project.style}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB]">
              <span className="text-[#6F6A60] block mb-0.5 uppercase tracking-wider text-[10px]">
                Project Duration
              </span>

              <span className="font-bold text-[#1C1C1A] text-sm">
                {project.completionTime}
              </span>
            </div>
          </div>

          {/* PROJECT DESCRIPTION */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">

            <div className="md:col-span-2 space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#1C1C1A]">
                Project Overview & Design
              </h3>

              <p className="text-[#6F6A60] text-sm leading-relaxed font-light">
                {project.description}
              </p>

              <div className="space-y-2 pt-2">
                <h4 className="font-semibold text-[#A8895B] text-xs uppercase tracking-wider">
                  Architectural Highlights
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1C1C1A]">
                  {project.features.map((feature, index) => (
                    <div
                      key={`${feature}-${index}`}
                      className="flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A8895B] shrink-0 mt-0.5" />

                      <span className="font-light">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* SOFTWARE DETAILS */}
            <div className="p-4 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] space-y-3">
              <h4 className="font-semibold text-[#1C1C1A] text-xs uppercase tracking-wider">
                Software & Technical Details
              </h4>

              <div className="flex flex-wrap gap-1.5">
                {project.softwareUsed.map((software, index) => (
                  <span
                    key={`${software}-${index}`}
                    className="px-2.5 py-1 rounded-md bg-[#EDE6D8] text-[#1C1C1A] border border-[#D6CCBB] text-[11px]"
                  >
                    {software}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-[#D6CCBB] text-xs space-y-1.5 font-light">
                <div className="flex justify-between gap-2 text-[#6F6A60]">
                  <span>Client Category:</span>

                  <span className="text-[#1C1C1A] font-medium text-right">
                    {project.clientType}
                  </span>
                </div>

                <div className="flex justify-between gap-2 text-[#6F6A60]">
                  <span>Project Type:</span>

                  <span className="text-[#A8895B] font-medium text-right">
                    {project.category.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="p-4 sm:p-6 border-t border-[#D6CCBB] bg-[#EDE6D8] flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-0 z-20">

          <div>
            <span className="text-xs text-[#6F6A60] block">
              Like this layout or elevation?
            </span>

            <span className="text-sm font-semibold text-[#1C1C1A]">
              Get a design for your plot
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-[#6F6A60] hover:text-[#1C1C1A]"
            >
              Close
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquireProject(project);
              }}
              className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#A8895B] hover:bg-[#B99B6B] text-black font-bold uppercase tracking-wider text-xs shadow-lg flex items-center gap-2 transition-all"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Inquire Similar House Plan</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};