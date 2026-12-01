import { ServiceItem } from '../types';

import floorplan2D from '../assets/images/floorplan_2d_architectural_1785303086729.jpg';
import house3DRender from '../assets/images/house_3d_render_modern_1785303100431.jpg';
import heroBungalow from '../assets/images/hero_luxury_bungalow_1785303071909.jpg';
import sketchupModel from '../assets/images/sketchup_3d_model_house_1785303117544.jpg';

export const servicesData: ServiceItem[] = [
  {
    id: '2d-floorplan',
    title: '2D Architectural Floor Plans',
    category: '2d-floorplan',
    tagline: 'Precision Blueprints & Permit-Ready Structural Layouts',
    iconName: 'Compass',
    heroImage: floorplan2D,
    shortDescription:
      'Custom, millimeter-accurate 2D architectural layouts, floor plans, column drawings, electrical/plumbing schemes, and Vastu orientation.',
    fullDescription:
      'Our 2D floor planning service transforms your vision and plot dimensions into precise, code-compliant, and space-optimized CAD blueprints. We focus on ergonomic spatial flow, structural integrity, zero area wastage, and environmental daylighting.',
    deliverables: [
      'Detailed Dimensioned Floor Layouts (Ground + Upper Levels)',
      'Column Centerline & Footing Layouts',
      'Door & Window Schedule & Elevation Specs',
      'Electrical, Plumbing & HVAC Rough-in Layouts',
      'Vastu & Climatic Solar Orientation Zoning Sheet',
      'Permit-Ready PDF & Scalable DWG CAD Files'
    ],
    turnaroundTime: '2 - 4 Business Days',
    startingPrice: '₹3,000 / plan',
    popularFor: 'Homeowners, Builders & Site Engineers',
    keyBenefits: [
      'Zero space wastage with ergonomic circulation',
      'Compatible with municipal building approval standards',
      'Includes 2 revision rounds for perfect personalization'
    ]
  },
  {
    id: '3d-render',
    title: '3D House Interior & Exterior Designs',
    category: '3d-render',
    tagline: 'Photorealistic Visualizations & Virtual Walkthroughs',
    iconName: 'Box',
    heroImage: house3DRender,
    shortDescription:
      'Hyper-realistic 3D exterior elevations and interior room visualizations with lighting simulation, materials, and textures.',
    fullDescription:
      'Visualize your dream home with photorealistic quality before laying a single brick. Our 3D rendering suite provides exact lighting studies, material accuracy (stone, wood, marble, metal), and immersive angles for confident building decisions.',
    deliverables: [
      '4K Ultra-HD Photorealistic Exterior Views (Day & Dusk)',
      '3D Interior Room Renderings (Living, Kitchen, Master Suite)',
      'Realistic Texture & Material Palette Specification',
      'Sunlight & Shadow Angle Simulation',
      '360-Degree Panoramic Virtual Tour Link',
      'High-Res Commercial Usage PDF/PNG Presentation'
    ],
    turnaroundTime: '4 - 7 Business Days',
    startingPrice: '₹6,500 / elevation',
    popularFor: 'Luxury House Builders & High-End Homeowners',
    keyBenefits: [
      'Eliminate costly construction modifications in advance',
      'Preview real lighting, textures, and material finishes',
      'Stunning marketing-grade renders for real estate developers'
    ]
  },
  {
    id: 'bungalow',
    title: 'Luxury Bungalow Designs',
    category: 'bungalow',
    tagline: 'Signature Single & Multi-Story Villa Architecture',
    iconName: 'Home',
    heroImage: heroBungalow,
    shortDescription:
      'Bespoke modern bungalow and villa architectural designs tailored for luxury estates, resort living, and spacious single-family properties.',
    fullDescription:
      'Crafting grand, serene, and iconic luxury bungalows that harmonize indoor comfort with outdoor greenery. From modern minimalist pavilion designs to timeless Mediterranean and tropical courtyards, we engineer complete architectural packages.',
    deliverables: [
      'Complete Architectural Master Plan & Site Zoning',
      'Signature Exterior Facade & Roof Geometry Design',
      'Indoor-Outdoor Courtyard & Pool Deck Layout',
      '2D Working Blueprints + 3D Render Package',
      'Material Specification & Structural Estimate Guide',
      'Landscape & Outdoor Lighting Integration'
    ],
    turnaroundTime: '7 - 12 Business Days',
    startingPrice: '₹49,999 / complete package',
    popularFor: 'Estate Owners & Custom Villa Projects',
    keyBenefits: [
      'Bespoke luxury architectural signature tailored to your plot',
      'Harmonized landscape, pool, and living space integration',
      'Complete end-to-end blueprint & rendering package'
    ]
  },
  {
    id: 'sketchup',
    title: 'SketchUp 3D Modeling Services',
    category: 'sketchup',
    tagline: 'Structured 3D CAD Modeling & BIM Component Exports',
    iconName: 'Layers',
    heroImage: sketchupModel,
    shortDescription:
      'Professional 3D SketchUp model creation from 2D drawings, hand sketches, or point cloud data with organized layers, components, and material tags.',
    fullDescription:
      'Need clean, edit-ready SketchUp 3D models for your architectural projects? We transform 2D CAD drawings, PDFs, or rough sketches into impeccably structured SketchUp (.skp) files optimized for rendering, Enscape, Lumion, or BIM integration.',
    deliverables: [
      'Clean Layered SketchUp 3D Model (.SKP file)',
      'Organized Component Hierarchy & Tag System',
      'Custom Millwork, Cabinetry & Facade Modeling',
      'Ready for V-Ray, Enscape, Lumion & Twinmotion',
      'Terrain Topography & Site Context Integration',
      'LayOut Document Package Setup (Optional)'
    ],
    turnaroundTime: '3 - 5 Business Days',
    startingPrice: '₹15,000 / model',
    popularFor: 'Architects, Interior Designers & Contractors',
    keyBenefits: [
      '100% clean geometry without redundant polygons',
      'Instant scene navigation with intuitive camera presets',
      'Fast delivery for ongoing architectural studio workloads'
    ]
  }
];