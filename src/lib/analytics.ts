// Google Analytics 4 Integration Utility for AV Architect

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

// Google Analytics Measurement ID
const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

let isInitialized = false;

/**
 * Initialize Google Analytics 4
 */
export const initGA = () => {
  if (typeof window === 'undefined' || isInitialized) {
    return;
  }

  // Stop if Measurement ID is missing
  if (!GA_MEASUREMENT_ID) {
    console.warn('[Google Analytics] Measurement ID is missing.');
    return;
  }

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];

  // Google Analytics standard gtag function
  window.gtag = function (...args: any[]) {
    window.dataLayer!.push(arguments);
  };

  window.gtag('js', new Date());

  // Configure GA4 without automatic page view
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
  });

  // Load Google Analytics script
  if (!document.getElementById('ga-script')) {
    const script = document.createElement('script');

    script.id = 'ga-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

    document.head.appendChild(script);
  }

  isInitialized = true;

  console.log('[Google Analytics] Initialized successfully.');
};

/**
 * Track page views
 */
export const trackPageView = (path: string, title?: string) => {
  if (!window.gtag) return;

  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
  });
};

/**
 * Track custom events
 */
export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (!window.gtag) return;

  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value,
  });
};