import triplexHero from '../assets/images/project/Olive Residency Triplex/1E8A3520.webp';
import triplexG1 from '../assets/images/project/Olive Residency Triplex/1E8A3525.webp';
import triplexG2 from '../assets/images/project/Olive Residency Triplex/1E8A3536.webp';
import triplexG3 from '../assets/images/project/Olive Residency Triplex/_PJM7366.webp';

import simplexHero from '../assets/images/project/Olive Residency simplex /_PJM6337.webp';
import simplexG1 from '../assets/images/project/Olive Residency simplex /_PJM6377.webp';
import simplexG2 from '../assets/images/project/Olive Residency simplex /_PJM6443.webp';

import p185Hero from '../assets/images/project/portfolio_185/_PJM4994.webp';
import p185G1 from '../assets/images/project/portfolio_185/_PJM5052.webp';
import p185G2 from '../assets/images/project/portfolio_185/_PJM5069.webp';

import p45Hero from '../assets/images/project/portfolio_45/DD_s1.webp';
import p45G1 from '../assets/images/project/portfolio_45/Bedroom 1_s1.webp';
import p45G2 from '../assets/images/project/portfolio_45/Kitchen_s1.webp';

import p57Hero from '../assets/images/project/portfolio_57/IMG_9213.webp';
import p57G1 from '../assets/images/project/portfolio_57/IMG_9238.webp';
import p57G2 from '../assets/images/project/portfolio_57/IMG_9291.webp';

import p96Hero from '../assets/images/project/portfolio_96/Elevation_s1.webp';
import p96G1 from '../assets/images/project/portfolio_96/DD_s3.webp';
import p96G2 from '../assets/images/project/portfolio_96/Terrace_s1.webp';

import pe59Hero from '../assets/images/project/portfolio_e59/PHOTO-2022-02-09-14-00-00.webp';
import pe59G1 from '../assets/images/project/portfolio_e59/PHOTO-2022-02-09-14-00-00 4.webp';

// Additional Gallery Assets
import triplexInt1 from '../assets/images/project/Olive Residency Triplex/1E8A3527.webp';
import triplexInt2 from '../assets/images/project/Olive Residency Triplex/1E8A3534.webp';
import triplexExt1 from '../assets/images/project/Olive Residency Triplex/1E8A3529.webp';
import triplexDrone1 from '../assets/images/project/Olive Residency Triplex/_PJM7397.webp';
import triplexDrone2 from '../assets/images/project/Olive Residency Triplex/_PJM7390.webp';
import p96Int1 from '../assets/images/project/portfolio_96/Lounge_s1.webp';
import p96Int2 from '../assets/images/project/portfolio_96/BD 1_s1.webp';
import p96Ext1 from '../assets/images/project/portfolio_96/Elevation_s2.webp';
import p96Terrace from '../assets/images/project/portfolio_96/Terrace_s2.webp';

const defaultTimeline = [
  { phase: 'Foundation', status: 'Completed', date: 'Jan 2022' },
  { phase: 'Structure', status: 'Completed', date: 'Jun 2022' },
  { phase: 'Interiors', status: 'Completed', date: 'Dec 2022' },
  { phase: 'Handover', status: 'Completed', date: 'Mar 2023' },
];

export const projects = [
  {
    id: 1,
    title: 'Olive Residency Triplex',
    location: 'Sector 57, Gurugram',
    type: 'Luxury Triplex',
    status: 'completed',
    area: '7,500 sq ft',
    year: '2023',
    image: triplexHero,
    heroImage: triplexHero,
    description: 'A magnificent triplex residence in Olive Residency, featuring expansive living spaces, double-height ceilings, and premium finishes.',
    bedrooms: 5,
    bathrooms: 6,
    parking: 3,
    price: '₹12.5 Cr onwards',
    features: ['Double Height Living', 'Private Elevator', 'Italian Marble', 'Home Theater'],
    gallery: [triplexHero, triplexG1, triplexG2, triplexG3],
    videoUrls: [
      'https://www.youtube.com/embed/3yLUIh8Fsmg',
      'https://www.youtube.com/embed/sTqqZAIINvc'
    ],
    timeline: defaultTimeline
  },
  {
    id: 2,
    title: 'Olive Residency Simplex',
    location: 'Sector 57, Gurugram',
    type: 'Luxury Apartment',
    status: 'completed',
    area: '4,200 sq ft',
    year: '2022',
    image: simplexHero,
    heroImage: simplexHero,
    description: 'Sophisticated single-floor living at Olive Residency, offering a seamless blend of modern design and functional luxury.',
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    price: '₹6.8 Cr onwards',
    features: ['Modular Kitchen', 'Spacious Balconies', 'Smart Home Ready', 'Premium Fixtures'],
    gallery: [simplexHero, simplexG1, simplexG2],
    videoUrls: ['https://www.youtube.com/embed/z87YQhjt8G8'],
    timeline: defaultTimeline
  },
  {
    id: 3,
    title: 'Portfolio 185',
    location: 'DLF Phase 5, Gurugram',
    type: 'Boutique Residence',
    status: 'completed',
    area: '5,000 sq ft',
    year: '2023',
    image: p185Hero,
    heroImage: p185Hero,
    description: 'A masterpiece of boutique architecture, Project 185 showcases our commitment to detailed craftsmanship and contemporary aesthetic.',
    bedrooms: 4,
    bathrooms: 5,
    parking: 3,
    price: '₹9.2 Cr onwards',
    features: ['Designer Lighting', 'Wooden Flooring', 'Terrace Garden', 'Security System'],
    gallery: [p185Hero, p185G1, p185G2],
    timeline: defaultTimeline
  },
  {
    id: 4,
    title: 'Portfolio 96',
    location: 'Sushant Lok 1, Gurugram',
    type: 'Modern Villa',
    status: 'under-construction',
    area: '5,800 sq ft',
    year: '2024',
    image: p96Hero,
    heroImage: p96Hero,
    description: 'An upcoming landmark in Sushant Lok, Project 96 features striking modern architecture and innovative space planning.',
    bedrooms: 5,
    bathrooms: 6,
    parking: 4,
    price: 'Contact for Price',
    features: ['Modern Elevation', 'Infinity Pool', 'Gymnasium', 'Landscaped Courtyard'],
    gallery: [p96Hero, p96G1, p96G2],
    timeline: defaultTimeline
  },
  {
    id: 5,
    title: 'Portfolio 57',
    location: 'Sector 57, Gurugram',
    type: 'Designer Floors',
    status: 'completed',
    area: '3,600 sq ft',
    year: '2022',
    image: p57Hero,
    heroImage: p57Hero,
    description: 'Elegant designer floors in Sector 57, offering premium independent living with modern amenities and high-end finishes.',
    bedrooms: 3,
    bathrooms: 4,
    parking: 2,
    price: '₹4.5 Cr onwards',
    features: ['Independent Parking', 'Servant Quarter', 'Power Backup', 'Vastu Compliant'],
    gallery: [p57Hero, p57G1, p57G2],
    timeline: defaultTimeline
  },
  {
    id: 6,
    title: 'Portfolio 45',
    location: 'Sector 45, Gurugram',
    type: 'Luxury Residence',
    status: 'completed',
    area: '4,500 sq ft',
    year: '2022',
    image: p45Hero,
    heroImage: p45Hero,
    description: 'A cozy yet luxurious residence in Sector 45, featuring warm interiors and meticulous attention to detail in every corner.',
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    price: '₹5.5 Cr onwards',
    features: ['Cozy Interiors', 'Premium Wardrobes', 'False Ceiling', 'UPVC Windows'],
    gallery: [p45Hero, p45G1, p45G2],
    timeline: defaultTimeline
  }
];

export const galleryImages = [
  { url: triplexHero, category: 'exteriors' },
  { url: triplexG1, category: 'interiors' },
  { url: triplexG2, category: 'interiors' },
  { url: triplexG3, category: 'interiors' },
  { url: simplexHero, category: 'interiors' },
  { url: simplexG1, category: 'interiors' },
  { url: simplexG2, category: 'interiors' },
  { url: p185Hero, category: 'interiors' },
  { url: p185G1, category: 'interiors' },
  { url: p185G2, category: 'interiors' },
  { url: p57Hero, category: 'interiors' },
  { url: p57G1, category: 'interiors' },
  { url: p57G2, category: 'interiors' },
  { url: p96Hero, category: 'exteriors' },
  { url: p96G1, category: 'interiors' },
  { url: p96G2, category: 'exteriors' },
  { url: pe59Hero, category: 'construction' },
  { url: pe59G1, category: 'construction' },
  { url: p45Hero, category: 'interiors' },
  { url: p45G1, category: 'interiors' },
  { url: p45G2, category: 'interiors' },
  { url: triplexInt1, category: 'interiors' },
  { url: triplexInt2, category: 'interiors' },
  { url: triplexExt1, category: 'exteriors' },
  { url: triplexDrone1, category: 'drone' },
  { url: triplexDrone2, category: 'drone' },
  { url: p96Int1, category: 'interiors' },
  { url: p96Int2, category: 'interiors' },
  { url: p96Ext1, category: 'exteriors' },
  { url: p96Terrace, category: 'exteriors' },
];
