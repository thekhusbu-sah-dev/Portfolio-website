export const PROJECT_FILTERS = ['All', 'Frontend', 'Full-Stack']

export const PROJECTS = [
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
    title: 'Nirman Skill Academy',
    category: 'Frontend',
    shortDesc:
      'Educational training platform with structured courses and inquiry capture.',
    problem:
      'Students struggled to compare vocational training tracks and submit admissions queries on mobile devices. Designed an intuitive 8-page training portal featuring clear syllabus breakdowns and streamlined lead generation.',
    features: [
      'Responsive multi-page course catalog with clear career track breakdowns',
      'Interactive enrollment inquiry form with validation and Node.js handling',
      'Fast-loading card layouts designed for low-bandwidth mobile visitors',
      'SEO-friendly heading hierarchy and accessible navigation structure',
    ],
    techStack: ['React', 'Tailwind CSS', 'Node.js'],
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Nirman Skill Academy collaborative learning environment',
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'gold-jewelry-ecommerce',
    title: 'Gold & Jewelry Showcase',
    category: 'Frontend',
    shortDesc:
      'Luxury jewelry showcase featuring live collection filtering and responsive galleries.',
    problem:
      'Traditional jewelry catalogs lacked fast filtering and clean mobile presentation. Engineered a high-contrast storefront showcase paired with Redux Toolkit state management and responsive collection views.',
    features: [
      'Live collection catalog with category, purity, and price filtering',
      'Redux Toolkit collection and inquiry state with instant updates',
      'Responsive gallery cards designed for high-contrast luxury imagery',
      'Fast frontend navigation and structured REST API integration',
    ],
    techStack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'REST API'],
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Gold & Jewelry luxury showcase',
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'rental-marketplace',
    title: 'Rental Marketplace',
    category: 'Frontend',
    shortDesc:
      'Housing and vehicle rental platform with interactive cards and filtering.',
    problem:
      'Renters needed one unified interface to browse apartments and vehicles with transparent pricing and direct owner contact. Built interactive listing cards and responsive search filters backed by REST endpoints.',
    features: [
      'Unified search and filter views across housing and vehicle listings',
      'Interactive property and vehicle cards with availability badges',
      'Direct owner inquiry and booking request submission workflows',
      'Clean responsive layout with validated listing detail modals',
    ],
    techStack: ['React', 'Node.js', 'MongoDB'],
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Rental Marketplace housing and vehicle platform preview',
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker Dashboard',
    category: 'Full-Stack',
    shortDesc:
      'Full-stack financial analytics app with CRUD tracking and cloud storage.',
    problem:
      'Spreadsheets made day-to-day income and expense monitoring slow and error-prone across devices. Created a responsive MERN dashboard offering instant balance calculations, category breakdowns, and cloud persistence.',
    features: [
      'Complete CRUD expense and income tracking with instant balance totals',
      'Category-wise financial analytics and date-range transaction filtering',
      'RESTful Express API connected to persistent MongoDB cloud storage',
      'Clean responsive dashboard deployed on Vercel with fast cold-start loads',
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Vercel'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Expense Tracker Dashboard analytics interface',
    liveUrl: null,
    githubUrl: 'https://github.com/thekhusbu-sah-dev/expense-tracker-fullstack',
  },
  {
    id: 'food-website-api',
    title: 'Food Website & Message API',
    category: 'Full-Stack',
    shortDesc:
      'Full-stack food ordering website integrated with a MongoDB Atlas message API.',
    problem:
      'A restaurant website needed reliable online menu ordering alongside persistent customer inquiry storage. Built a dedicated Express REST API backed by MongoDB Atlas for real-time order and message handling.',
    features: [
      'Dynamic menu browsing with category sections and responsive layouts',
      'Custom Express REST endpoints for customer orders and contact messages',
      'MongoDB Atlas cloud database integration with schema validation',
      'Structured JSON API error handling and instant submission feedback',
    ],
    techStack: ['Node.js', 'Express', 'MongoDB Atlas'],
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Food Website & Message API culinary showcase',
    liveUrl: null,
    githubUrl: null,
  },
]
