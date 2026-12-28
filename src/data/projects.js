import sriVaariImg from '../assets/projects/sri-vaari-villas.png'
import nirmanImg from '../assets/projects/nirman-skills.png'
import globeHopImg from '../assets/projects/globe-hop-travel.png'
import goldShineImg from '../assets/projects/shree-jewelstudio.png'
import luxeAuraImg from '../assets/projects/luxeaura-rent.png'

export const PROJECT_FILTERS = ['All', 'Frontend', 'Full-Stack']

export const PROJECTS = [
  {
    id: 'sri-vaari-villas',
    title: 'Sri Vaari Villas',
    category: 'Frontend',
    shortDesc:
      'Luxury gated villa community showcase with interactive floor plans and site-visit booking.',
    problem:
      'A 45+ luxury villa residential project in Dharmavaram needed a refined web presence to present architectural layouts, specifications, and site-visit inquiries cleanly. Built an interactive multi-page showcase with carousel hero slides and structured facility views.',
    features: [
      'Auto-advancing 3-slide hero carousel with site visit and villa CTAs',
      'Dedicated pages for Project Layout, Floor Plans, Specifications & Facilities',
      'Responsive community overview highlighting 45+ exclusive luxury villas',
      'Direct contact inquiry flows and fast static deployment on Vercel',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    image: sriVaariImg,
    imageAlt: 'Sri Vaari Villas live website preview',
    liveUrl: 'https://sri-vaari-villas.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'chandan-tiles',
    title: 'Chandan Tiles & Ceramics',
    category: 'Frontend',
    shortDesc:
      'Modern tile and stone showcase platform with responsive product catalogs.',
    problem:
      'A growing ceramics brand needed a fast, structured digital showcase to display hundreds of tile finishes and capture showroom inquiries without clutter. Built a modular multi-page React interface backed by clean Express/MongoDB catalog schemas.',
    features: [
      'Filterable ceramic, vitrified, and natural stone product showcase views',
      'Mobile-first responsive gallery grid with optimized image loading',
      'Structured specification sheets and direct showroom inquiry capture',
      'Clean semantic markup and fast static deployment architecture',
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Chandan Tiles & Ceramics modern interior showcase',
    liveUrl: null,
    githubUrl: 'https://github.com/thekhusbu-sah-dev/Chandan_website',
  },
  {
    id: 'nirman-skill-academy',
    title: 'Nirman Skills Academy',
    category: 'Frontend',
    shortDesc:
      'Educational training institute website with course tracks, FAQs, and consultation booking.',
    problem:
      'Students needed a clear, mobile-friendly portal to explore technical and creative training programs and schedule counseling sessions. Built a multi-page academy website featuring course breakdowns, interactive FAQs, and consultation capture.',
    features: [
      'Structured course catalog covering Graphic Design, Animation & Full-Stack Dev',
      'Interactive consultation booking form with service selection',
      'Expandable FAQ accordion and student mentorship highlights',
      'WhatsApp quick-connect integration deployed on Vercel',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    image: nirmanImg,
    imageAlt: 'Nirman Skills Academy live website preview',
    liveUrl: 'https://eduhub-web-one.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'globe-hop-travel',
    title: 'GlobeHop Travel',
    category: 'Frontend',
    shortDesc:
      'Multi-page travel agency platform with destination carousels, itineraries, and trip booking.',
    problem:
      'Travelers planning solo, family, or luxury holidays needed an engaging way to explore international itineraries and travel services in one place. Built a responsive travel showcase with multi-slide hero cards and curated destination galleries.',
    features: [
      'Interactive hero slider covering Flights, Hotels, Transport, Guides & Visas',
      'Filterable destination & itinerary carousels across global hotspots',
      '6-step transparent booking process and traveler-category navigation',
      'Integrated Google Maps location embed and WhatsApp inquiry support',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    image: globeHopImg,
    imageAlt: 'GlobeHop Travel live website preview',
    liveUrl: 'https://globe-hop-travel.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'gold-jewelry-showcase',
    title: 'Shree JewelStudio (Gold & Jewelry)',
    category: 'Frontend',
    shortDesc:
      'Luxury jewelry showcase featuring curated gold, bridal & diamond collections.',
    problem:
      'A fine jewelry studio with 30+ years of craftsmanship wanted a high-contrast digital storefront to highlight customized bridal and antique collections. Engineered an elegant multi-page showcase with collection carousels and appointment requests.',
    features: [
      '3-slide luxury hero carousel with bespoke gold and bridal storytelling',
      'Curated showcase for Rings, Earrings, Necklaces & Bridal Sets',
      'Artisan craftsmanship story and hallmark authenticity highlights',
      'Private boutique consultation & custom design request flow',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    image: goldShineImg,
    imageAlt: 'Shree JewelStudio Gold & Jewelry live website preview',
    liveUrl: 'https://gold-shine-2026-6a6a.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'luxeaura-rental-ecommerce',
    title: 'LuxeAura — Fashion & Rental E-Commerce',
    category: 'Full-Stack',
    shortDesc:
      'Full-stack fashion & event rental e-commerce app with authentication, bag, and wishlist.',
    problem:
      'Shoppers looking to both buy and rent curated couture for events needed seamless account authentication, wishlist saving, and cart checkout. Built a full-stack e-commerce web application with login/signup flows and Shop & Rent sections.',
    features: [
      'Secure user Login & Create Account authentication workflows',
      'Dual Shop & Rent couture catalog alongside curated Events styling',
      'Interactive shopping bag drawer, wishlist management & promo codes',
      'Full-stack React frontend connected to REST API & Vercel deployment',
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Vercel'],
    image: luxeAuraImg,
    imageAlt: 'LuxeAura Fashion & Rental E-Commerce live website preview',
    liveUrl: 'https://client-omega-six-80.vercel.app/login',
    githubUrl: null,
  },
]
