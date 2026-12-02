import React, { lazy, Suspense, useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
const AdminFeedbackPanel = lazy(() => import('./components/AdminFeedbackPanel'));
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { Preloader } from './components/Preloader';
import { ScrollToTop } from './components/ScrollToTop';
import { MobileActionBar } from './components/MobileActionBar';
import { PortfolioProject, ServiceItem } from './types';
import { initGA, trackPageView, trackEvent } from './lib/analytics';

export default function App() {
  const [activeProjectModal, setActiveProjectModal] =
    useState<PortfolioProject | null>(null);

  const [prefilledService, setPrefilledService] =
    useState<ServiceItem | null>(null);

  const [prefilledProject, setPrefilledProject] =
    useState<PortfolioProject | null>(null);

  // Initialize Google Analytics
  useEffect(() => {
    initGA();
    trackPageView(window.location.pathname, document.title);
  }, []);

  const scrollToContact = () => {
    trackEvent('click_cta', 'Navigation', 'Scroll to Contact');

    const el = document.getElementById('contact');

    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  const scrollToPortfolio = () => {
    trackEvent('click_cta', 'Navigation', 'Scroll to Portfolio');

    const el = document.getElementById('portfolio');

    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  const handleSelectServiceForInquiry = (service: ServiceItem) => {
    trackEvent('select_service', 'Inquiry', service.title);

    setPrefilledService(service);
    setPrefilledProject(null);

    scrollToContact();
  };

  const handleInquireProject = (project: PortfolioProject) => {
    trackEvent('inquire_project', 'Inquiry', project.title);

    setPrefilledProject(project);
    setPrefilledService(null);

    scrollToContact();
  };

  const handleOpenProjectModal = (project: PortfolioProject) => {
    trackEvent(
      'view_project_details',
      'Portfolio',
      project.title
    );

    setActiveProjectModal(project);
  };

  // Private admin feedback page
  // Open /admin/feedback in the browser
  if (window.location.pathname === '/admin/feedback') {
    return (
      <Suspense fallback={<div className='min-h-screen flex items-center justify-center'>Loading admin panel...</div>}>
        <AdminFeedbackPanel />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#1C1C1A] font-sans selection:bg-[#A8895B] selection:text-black">

      {/* Preloader */}
      <Preloader />

      {/* Navbar */}
      <Navbar
        onOpenConsultation={scrollToContact}
      />

      {/* Main Page */}
      <main>

        {/* Hero */}
        <Hero
          onExplorePortfolio={scrollToPortfolio}
          onOpenConsultation={scrollToContact}
        />

        {/* About */}
        <AboutSection />

        {/* Services */}
        <ServicesSection
          onSelectServiceForInquiry={
            handleSelectServiceForInquiry
          }
        />

        {/* Portfolio */}
        <PortfolioSection
          onSelectProject={handleOpenProjectModal}
        />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Contact */}
        <ContactSection
          prefilledService={prefilledService}
          prefilledProject={prefilledProject}
        />

      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />

      {/* Scroll To Top */}
      <ScrollToTop />

      {/* Mobile Action Bar */}
      <MobileActionBar
        onOpenConsultation={scrollToContact}
      />

      {/* Project Modal */}
      <ProjectModal
        project={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
        onInquireProject={handleInquireProject}
      />

    </div>
  );
}
