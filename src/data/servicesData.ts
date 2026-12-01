import type { ServiceItem } from '../types';

import floorplan2D from '../assets/images/floorplan_2d_architectural_1785303086729.jpg';
import house3DRender from '../assets/images/house_3d_render_modern_1785303100431.jpg';
import heroBungalow from '../assets/images/hero_luxury_bungalow_1785303071909.jpg';
import sketchupModel from '../assets/images/sketchup_3d_model_house_1785303117544.jpg';

export const servicesData: ServiceItem[] = [

  // 1. 2D Architectural Floor Plan Design
  {
    id: '2d-floorplan',

    title: '2D Architectural Floor Plans',

    category: '2d-floorplan',

    tagline: 'Practical House Planning & Detailed 2D Drawings',

    iconName: 'Compass',

    heroImage: floorplan2D,

    shortDescription:
      'Get professionally designed 2D house floor plans based on your plot dimensions, room requirements, family needs and preferred layout. Serving residential design projects in Hisar, Haryana and beyond.',

    fullDescription:
      'AV Architect provides 2D house floor plan design services for residential properties. We transform your plot dimensions and requirements into practical architectural layouts with thoughtful room arrangements, circulation, natural lighting and ventilation. Floor plans can be developed according to your preferred design requirements and applicable local building guidelines.',

    deliverables: [
      'Detailed 2D House Floor Plan',
      'Ground Floor and Upper Floor Layouts (As Required)',
      'Room Dimensions and Space Planning',
      'Door and Window Placement',
      'Column Layout (If Included in Project Scope)',
      'PDF Drawings and DWG CAD Files (As Agreed)',
    ],

    turnaroundTime: '2 - 4 Business Days',

    startingPrice: '₹3,000 / plan',

    popularFor: 'Homeowners, Builders & Property Owners',

    keyBenefits: [
      'Better utilization of available plot space',
      'Practical room arrangements and circulation',
      'Design based on individual requirements',
      'Revision options as agreed before project start',
    ],
  },

  // 2. 3D House Elevation and Visualization
  {
    id: '3d-render',

    title: '3D House Elevation & Interior Designs',

    category: '3d-render',

    tagline: 'Realistic Exterior & Interior 3D Visualization',

    iconName: 'Box',

    heroImage: house3DRender,

    shortDescription:
      'Visualize your dream home with 3D front elevation, exterior facade designs and interior room renders. Explore building materials, colours, textures and lighting before construction.',

    fullDescription:
      'Our 3D architectural visualization service helps homeowners understand how their proposed house may look after construction. We create 3D house front elevations, exterior designs and interior visualizations using suitable architectural modeling and rendering tools. Materials, colours, textures, lighting and design details can be explored according to your project requirements.',

    deliverables: [
      '3D House Front Elevation Design',
      'Exterior 3D Views and Render Images',
      'Interior Room Visualization (As Required)',
      'Material, Colour and Texture Selection',
      'Daylight and Exterior Lighting Visualization',
      'High-Resolution JPG or PNG Render Images',
    ],

    turnaroundTime: '4 - 7 Business Days',

    startingPrice: '₹6,500 / elevation',

    popularFor: 'Homeowners, Builders & Property Developers',

    keyBenefits: [
      'Visualize your house design before construction',
      'Compare exterior colours and material combinations',
      'Understand the appearance of your proposed building',
      'Present your design ideas through realistic 3D images',
    ],
  },

  // 3. Bungalow and Villa Design
  {
    id: 'bungalow',

    title: 'Bungalow & Villa Architectural Designs',

    category: 'bungalow',

    tagline: 'Modern, Classic & Luxury Residential Designs',

    iconName: 'Home',

    heroImage: heroBungalow,

    shortDescription:
      'Explore customized bungalow and villa designs with attractive front elevations, functional floor plans and thoughtfully planned residential spaces.',

    fullDescription:
      'AV Architect develops bungalow and villa design concepts according to plot dimensions, lifestyle requirements and architectural preferences. From modern and contemporary homes to classic and traditional bungalow styles, our design approach focuses on aesthetics, functionality and practical space planning.',

    deliverables: [
      'Bungalow Floor Plan Design',
      'Exterior Facade and Front Elevation',
      '2D Architectural Layouts',
      '3D Exterior Visualization',
      'Material and Colour Suggestions',
      'Landscape and Outdoor Space Planning (As Required)',
    ],

    turnaroundTime: '7 - 12 Business Days',

    startingPrice: '₹49,999 / complete package',

    popularFor: 'Bungalow Owners & Custom Home Projects',

    keyBenefits: [
      'Design concepts based on your plot and requirements',
      'Modern, classic and contemporary design options',
      'Coordination between floor plans and 3D elevation',
      'Better visualization of residential spaces',
    ],
  },

  // 4. SketchUp 3D Modeling
  {
    id: 'sketchup',

    title: 'SketchUp 3D Modeling Services',

    category: 'sketchup',

    tagline: 'Architectural 3D Models & Detailed Visualization',

    iconName: 'Layers',

    heroImage: sketchupModel,

    shortDescription:
      'Get architectural SketchUp 3D models created from 2D drawings, CAD plans or reference sketches. Suitable for house modeling, exterior design and interior visualization projects.',

    fullDescription:
      'Our SketchUp 3D modeling service converts architectural drawings, floor plans and reference sketches into organized three-dimensional models. These models help architects, interior designers, contractors and homeowners visualize building forms, interior spaces, furniture arrangements and exterior details.',

    deliverables: [
      'Architectural SketchUp 3D Model',
      'Organized Groups, Components and Tags',
      'Exterior and Interior 3D Modeling (As Required)',
      'Furniture and Custom Element Modeling',
      'Material and Texture Application',
      'SKP File and Render Views (As Agreed)',
    ],

    turnaroundTime: '3 - 5 Business Days',

    startingPrice: '₹15,000 / model',

    popularFor: 'Architects, Interior Designers & Contractors',

    keyBenefits: [
      'Understand architectural designs in 3D',
      'Convert 2D drawings into 3D models',
      'Explore materials and design details',
      'Useful for architectural presentation and visualization',
    ],
  },

];