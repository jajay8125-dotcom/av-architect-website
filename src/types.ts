export interface PortfolioProject {
  id: string;
  title: string;
  category: '2d-floorplan' | '3d-render' | 'bungalow' | 'sketchup';
  subtitle: string;
  location: string;
  areaSqFt: number;
  bedrooms?: number;
  bathrooms?: number;
  floors?: number;
  image2D?: string;
  image3D: string;
  galleryImages: string[];
  description: string;
  features: string[];
  style: string;
  completionTime: string;
  clientType: string;
  softwareUsed: string[];
  tags?: string[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: '2d-floorplan' | '3d-render' | 'bungalow' | 'sketchup';
  tagline: string;
  iconName: string;
  heroImage: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  turnaroundTime: string;
  startingPrice: string;
  popularFor: string;
  keyBenefits: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  projectType: string;
  rating: number;
  quote: string;
  avatar: string;
  projectArea: string;
  verified: boolean;
  date: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  plotSizeSqFt: string;
  budgetRange: string;
  timeline: string;
  message: string;
  preferredContact: 'whatsapp' | 'call' | 'email';
}

export interface AIDesignAdvisorRequest {
  plotDimensions: string;
  facingDirection: string;
  budgetLevel: string;
  desiredRooms: string;
  architecturalStyle: string;
  specialRequirements?: string;
}

export interface AIDesignAdvisorResponse {
  recommendationTitle: string;
  idealLayoutSummary: string;
  zoningBreakdown: {
    groundFloor: string[];
    firstFloor?: string[];
    terraceOrBasement?: string[];
  };
  estimatedCostRange: string;
  estimatedTimeline: string;
  vastuOrientationTips: string[];
  suggested3DLightingMaterials: string[];
}
