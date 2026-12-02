import { PortfolioProject } from '../types';

import heroBungalow from '../assets/images/hero_luxury_bungalow_1785303071909.jpg';
import floorplan2D from '../assets/images/floorplan_2d_architectural_1785303086729.jpg';
import house3DRender from '../assets/images/house_3d_render_modern_1785303100431.jpg';
import sketchupModel from '../assets/images/sketchup_3d_model_house_1785303117544.jpg';
import luxuryVilla from '../assets/images/luxury_bungalow_villa_1785303136486.jpg';

// Newly uploaded 3D house renders & interior project images
import prairieBungalow from '../assets/images/prairie_bungalow_facade_1785314732060.jpg';
import neoclassicalVilla from '../assets/images/neoclassical_white_villa_1785314762535.jpg';
import executiveOffice from '../assets/images/executive_office_suite_1785314794573.jpg';
import commercialGym from '../assets/images/commercial_gym_interior_1785314827968.jpg';
import minimalistDuplex from '../assets/images/minimalist_duplex_facade_1785314858357.jpg';
import luxuryBathroom from '../assets/images/luxury_master_bathroom_1785314929683.jpg';

const images = import.meta.glob(
  '../assets/images/**/*.{jpg,jpeg,webp}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
) as Record<string, string>;

const findImage = (name: string, folder?: string) => {
  const entries = Object.entries(images);

  const matches = entries.filter(([path]) => {
    const pathLower = path.toLowerCase();
    const nameLower = name.toLowerCase();

    return (
      pathLower.includes(nameLower) &&
      (!folder || pathLower.includes(folder.toLowerCase()))
    );
  });

  const result =
    matches.find(([path]) => path.toLowerCase().endsWith('.webp')) ||
    matches.find(([path]) => /\.(jpg|jpeg)$/i.test(path));

  return result?.[1] || '';
};
export const portfolioProjects: PortfolioProject[] = [
  {
  id: 'floor-plan-30x60',
  title: "30' × 60' 3 BHK Ground Floor Plan",
  category: '2d-floorplan',
  subtitle: 'Residential 3 BHK ground floor planning with practical room layout and space utilization.',
  location: 'India',
  areaSqFt: 1800,
  bedrooms: 3,
  bathrooms: 2,
  floors: 1,
  image2D: findImage("30' by 60' 3BHK ground floor plan", "floor plans"),
  image3D: findImage("30' by 60' 3BHK ground floor plan", "floor plans"),
  galleryImages: [
    findImage("30' by 60' 3BHK ground floor plan", "floor plans")
  ].filter(Boolean),
  description: 'Residential 3 BHK ground floor planning with practical room layout and space utilization.',
  features: [],
  style: 'Modern Residential',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['AutoCAD'],
  tags: ['AutoCAD', '2D Planning', '3 BHK'],
  featured: true
},
{
  id: 'floor-plan-35x62-first',
  title: "35' × 62' 4 BHK First Floor Plan",
  category: '2d-floorplan',
  subtitle: '4 BHK first floor residential plan designed with functional circulation and room arrangement.',
  location: 'India',
  areaSqFt: 2170,
  bedrooms: 4,
  bathrooms: 3,
  floors: 1,
  image2D: findImage("35' by 62' 4 BHK first floor plan", "floor plans"),
  image3D: findImage("35' by 62' 4 BHK first floor plan", "floor plans"),
  galleryImages: [findImage("35' by 62' 4 BHK first floor plan", "floor plans")].filter(Boolean),
  description: '4 BHK first floor residential plan designed with functional circulation and room arrangement.',
  features: [],
  style: 'Residential Floor Plan',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['AutoCAD'],
  tags: ['AutoCAD', '2D Planning', '4 BHK'],
  featured: true
},

{
  id: 'floor-plan-35x62-ground',
  title: "35' × 62' 4 BHK Ground Floor Plan",
  category: '2d-floorplan',
  subtitle: '4 BHK ground floor residential layout with a practical and comfortable space arrangement.',
  location: 'India',
  areaSqFt: 2170,
  bedrooms: 4,
  bathrooms: 3,
  floors: 1,
  image2D: findImage("35' by 62' 4 BHK ground floor plan", "floor plans"),
  image3D: findImage("35' by 62' 4 BHK ground floor plan", "floor plans"),
  galleryImages: [findImage("35' by 62' 4 BHK ground floor plan", "floor plans")].filter(Boolean),
  description: '4 BHK ground floor residential layout with a practical and comfortable space arrangement.',
  features: [],
  style: 'Residential Floor Plan',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['AutoCAD'],
  tags: ['AutoCAD', '2D Planning', '4 BHK'],
  featured: true
},

{
  id: 'floor-plan-37x70',
  title: "37' × 70' 3 BHK Ground Floor Plan",
  category: '2d-floorplan',
  subtitle: '3 BHK ground floor residential planning with an efficient use of available space.',
  location: 'India',
  areaSqFt: 2590,
  bedrooms: 3,
  bathrooms: 2,
  floors: 1,
  image2D: findImage("37' by 70' 3 BHK ground floor plan", "floor plans"),
  image3D: findImage("37' by 70' 3 BHK ground floor plan", "floor plans"),
  galleryImages: [findImage("37' by 70' 3 BHK ground floor plan", "floor plans")].filter(Boolean),
  description: '3 BHK ground floor residential planning with an efficient use of available space.',
  features: [],
  style: 'Residential Floor Plan',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['AutoCAD'],
  tags: ['AutoCAD', '2D Planning', '3 BHK'],
  featured: true
},

{
  id: 'villa-106x223-first',
  title: "106' × 223' Villa First Floor Plan",
  category: '2d-floorplan',
  subtitle: 'Large-scale villa first floor planning with organized spaces and circulation.',
  location: 'India',
  areaSqFt: 23638,
  floors: 1,
  image2D: findImage("106' by 223' villa first floor plan", "floor plans"),
  image3D: findImage("106' by 223' villa first floor plan", "floor plans"),
  galleryImages: [findImage("106' by 223' villa first floor plan", "floor plans")].filter(Boolean),
  description: 'Large-scale villa first floor planning with organized spaces and circulation.',
  features: [],
  style: 'Luxury Villa Plan',
  completionTime: '—',
  clientType: 'Villa Owner',
  softwareUsed: ['AutoCAD'],
  tags: ['AutoCAD', 'Villa Planning', '2D Planning'],
  featured: true
},

{
  id: 'villa-106x223-ground',
  title: "106' × 223' Villa Ground Floor Plan",
  category: '2d-floorplan',
  subtitle: 'Large villa ground floor plan developed with detailed room planning and spatial organization.',
  location: 'India',
  areaSqFt: 23638,
  floors: 1,
  image2D: findImage("106' by 223' villa ground floor plan", "floor plans"),
  image3D: findImage("106' by 223' villa ground floor plan", "floor plans"),
  galleryImages: [findImage("106' by 223' villa ground floor plan", "floor plans")].filter(Boolean),
  description: 'Large villa ground floor plan developed with detailed room planning and spatial organization.',
  features: [],
  style: 'Luxury Villa Plan',
  completionTime: '—',
  clientType: 'Villa Owner',
  softwareUsed: ['AutoCAD'],
  tags: ['AutoCAD', 'Villa Planning', '2D Planning'],
  featured: true
},
{
  id: 'exterior-2-story',
  title: '2 Storey House Elevation',
  category: '3d-render',
  subtitle: 'Modern two-storey residential exterior elevation.',
  location: 'India',
  areaSqFt: 2500,
  floors: 2,
  image2D: findImage('2 story house elevation 6', 'exterior/elevation'),
  image3D: findImage('2 story house elevation 6', 'exterior/elevation'),
  galleryImages: [
    findImage('2 story house elevation 6', 'exterior/elevation')
  ].filter(Boolean),
  description: 'Modern two-storey residential exterior elevation.',
  features: [],
  style: 'Modern Exterior',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['SketchUp', 'AutoCAD'],
  tags: ['Exterior', 'Elevation', '3D Design'],
  featured: true
},
{
  id: 'exterior-cafe',
  title: 'Cafe Exterior Elevation',
  category: '3d-render',
  subtitle: 'Contemporary cafe exterior elevation and facade design.',
  location: 'India',
  areaSqFt: 1800,
  floors: 2,
  image2D: findImage('cafe elevation 8', 'exterior/elevation'),
  image3D: findImage('cafe elevation 8', 'exterior/elevation'),
  galleryImages: [
    findImage('cafe elevation 8', 'exterior/elevation'),
    findImage('cafe elevation 8 side view 1', 'exterior/side view'),
    findImage('cafe elevation 8 side view 2', 'exterior/side view'),
  ].filter(Boolean),
  description: 'Contemporary cafe exterior elevation and facade design.',
  features: [],
  style: 'Contemporary Cafe',
  completionTime: '—',
  clientType: 'Commercial',
  softwareUsed: ['SketchUp', 'AutoCAD'],
  tags: ['Exterior', 'Cafe', 'Elevation'],
  featured: true
},
{
  id: 'exterior-classic',
  title: 'Classic Villa Elevation',
  category: '3d-render',
  subtitle: 'Classic-style villa exterior with a balanced facade composition.',
  location: 'India',
  areaSqFt: 3500,
  floors: 2,
  image2D: findImage('classic elevation 5', 'exterior/elevation'),
  image3D: findImage('classic elevation 5', 'exterior/elevation'),
  galleryImages: [
    findImage('classic elevation 5', 'exterior/elevation'),
    findImage('classic elevation 5 side view 1', 'exterior/side view'),
  ].filter(Boolean),
  description: 'Classic-style villa exterior with a balanced facade composition.',
  features: [],
  style: 'Classic Villa',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['SketchUp', 'AutoCAD'],
  tags: ['Exterior', 'Villa', 'Classic Design'],
  featured: true
},

{
  id: 'exterior-farm-house',
  title: 'Farm House Elevation',
  category: '3d-render',
  subtitle: 'Contemporary farmhouse exterior elevation with a clean architectural form.',
  location: 'India',
  areaSqFt: 3000,
  floors: 1,
  image2D: findImage('farm house elevation 7', 'exterior/elevation'),
  image3D: findImage('farm house elevation 7', 'exterior/elevation'),
  galleryImages: [
    findImage('farm house elevation 7', 'exterior/elevation'),
    findImage('farm house elevation 7 side view 1', 'exterior/side view'),
    findImage('farm house elevation 7 top view 1', 'exterior/top view'),
  ].filter(Boolean),
  description: 'Contemporary farmhouse exterior elevation with a clean architectural form.',
  features: [],
  style: 'Modern Farm House',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['SketchUp', 'AutoCAD'],
  tags: ['Exterior', 'Farm House', 'Elevation'],
  featured: true
},

{
  id: 'exterior-modern-villa',
  title: 'Modern Villa Elevation',
  category: '3d-render',
  subtitle: 'Modern villa facade design with contemporary architectural detailing.',
  location: 'India',
  areaSqFt: 4000,
  floors: 2,
  image2D: findImage('modern villa elevation 4', 'exterior/elevation'),
  image3D: findImage('modern villa elevation 4', 'exterior/elevation'),
  galleryImages: [
    findImage('modern villa elevation 4', 'exterior/elevation'),
  ].filter(Boolean),
  description: 'Modern villa facade design with contemporary architectural detailing.',
  features: [],
  style: 'Modern Villa',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['SketchUp', 'AutoCAD'],
  tags: ['Exterior', 'Modern Villa', 'Elevation'],
  featured: true
},

{
  id: 'exterior-single-bungalow',
  title: 'Single Storey Bungalow',
  category: '3d-render',
  subtitle: 'Single-storey bungalow exterior elevation.',
  location: 'India',
  areaSqFt: 2200,
  floors: 1,
  image2D: findImage('single story banglow elevation 1', 'exterior/elevation'),
  image3D: findImage('single story banglow elevation 1', 'exterior/elevation'),
  galleryImages: [
    findImage('single story banglow elevation 1', 'exterior/elevation'),
  ].filter(Boolean),
  description: 'Single-storey bungalow exterior elevation.',
  features: [],
  style: 'Modern Bungalow',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['SketchUp', 'AutoCAD'],
  tags: ['Exterior', 'Bungalow', 'Elevation'],
  featured: true
},

{
  id: 'exterior-single-modern',
  title: 'Single Storey Modern House',
  category: '3d-render',
  subtitle: 'Modern single-storey residential exterior design.',
  location: 'India',
  areaSqFt: 2000,
  floors: 1,
  image2D: findImage('single story modern elevation 3', 'exterior/elevation'),
  image3D: findImage('single story modern elevation 3', 'exterior/elevation'),
  galleryImages: [
    findImage('single story modern elevation 3', 'exterior/elevation'),
    findImage('single story modern elevation 3 side view 1', 'exterior/side view'),
  ].filter(Boolean),
  description: 'Modern single-storey residential exterior design.',
  features: [],
  style: 'Modern House',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['SketchUp', 'AutoCAD'],
  tags: ['Exterior', 'Modern House', 'Elevation'],
  featured: true
},

{
  id: 'exterior-villa',
  title: 'Villa Elevation',
  category: '3d-render',
  subtitle: 'Residential villa exterior elevation with multiple facade views.',
  location: 'India',
  areaSqFt: 4500,
  floors: 2,
  image2D: findImage('villa elevation 2', 'exterior/elevation'),
  image3D: findImage('villa elevation 2', 'exterior/elevation'),
  galleryImages: [
    findImage('villa elevation 2', 'exterior/elevation'),
    findImage('villa elevation 2 side view 1', 'exterior/side view'),
    findImage('villa elevation 2 side view 2', 'exterior/side view'),
    findImage('villa elevation 2 side view 3', 'exterior/side view'),
    findImage('villa elevation 2 side view 4', 'exterior/side view'),
    findImage('villa elevation 2 side view 1', 'exterior/back view'),
  ].filter(Boolean),
  description: 'Residential villa exterior elevation with multiple facade views.',
  features: [],
  style: 'Modern Villa',
  completionTime: '—',
  clientType: 'Residential',
  softwareUsed: ['SketchUp', 'AutoCAD'],
  tags: ['Exterior', 'Villa', 'Elevation'],
  featured: true
},
     {
    id: 'proj-11',
    title: 'Titan Commercial Fitness & Gym Studio',
    category: '3d-render',
    subtitle: 'Dark Bronze Industrial Gym Interior Render with Linear Ceiling Lighting',
    location: 'India',
    areaSqFt: 3200,
    floors: 1,
    image2D: floorplan2D,
    image3D: commercialGym,
    galleryImages: [
      commercialGym,
      executiveOffice,
      sketchupModel
    ],
    description: 'A state-of-the-art commercial gym interior visualization featuring dark bronze acoustic wall panels, custom geometric overhead LED light channels, heavy-duty workout zones, and motivational wall graphics.',
    features: [
      'Custom ceiling geometry with embedded high-lumen linear LED tracks',
      'Full-height wall mirrors with integrated backlighting',
      'Heavy-impact rubber flooring layout and equipment zoning',
      'Dedicated strength, cable machine, and free-weights areas'
    ],
    style: 'Dark Industrial Fitness Luxury',
    completionTime: '7 Days',
    clientType: 'Gym Franchise Owner',
    softwareUsed: ['SketchUp Pro', 'V-Ray 6', 'Photoshop CC'],
    tags: ['Interior', 'Commercial', 'Gym', '3D Render'],
    featured: false
  },
  {
    id: 'proj-12',
    title: 'Sanctuary Master Spa Bathroom Interior',
    category: '3d-render',
    subtitle: 'Beige Italian Marble & Floating Timber Vanity Interior Render',
    location: 'India',
    areaSqFt: 350,
    floors: 1,
    image2D: floorplan2D,
    image3D: luxuryBathroom,
    galleryImages: [
      luxuryBathroom,
      executiveOffice,
      house3DRender
    ],
    description: 'A serene master bathroom retreat rendered in warm beige vein marble, featuring a custom floating timber vanity, oval ceramic vessel sink, frameless glass rain shower, and vertical wood slat accents.',
    features: [
      'Full height Italian beige porcelain marble wall & floor cladding',
      'Floating moisture-resistant teak veneer vanity with LED under-glow',
      'Recessed shower niche storage with warm LED strip lighting',
      'Matte black designer sanitary fittings & frameless glass partition'
    ],
    style: 'Modern Organic Spa Minimalist',
    completionTime: '3 Days',
    clientType: 'Private Residence Owner',
    softwareUsed: ['3ds Max', 'V-Ray 6', 'Corona Renderer'],
    tags: ['Interior', 'Bathroom', '3D Render', 'Luxury'],
    featured: false
  },

   
];
