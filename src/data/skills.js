export const HERO_ROLES = [
  'React Developer',
  'Full-Stack Developer',
  'Frontend Developer',
  'MERN Stack Specialist',
]

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    tag: '01',
    type: 'bars',
    items: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'JavaScript ES6+', level: 88 },
      { name: 'React.js', level: 88 },
      { name: 'Redux Toolkit', level: 82 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    tag: '02',
    type: 'bars',
    items: [
      { name: 'Node.js', level: 82 },
      { name: 'Express.js', level: 80 },
      { name: 'REST APIs', level: 85 },
      { name: 'PHP', level: 75 },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    tag: '03',
    type: 'bars',
    items: [
      { name: 'MongoDB', level: 82 },
      { name: 'MySQL', level: 78 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    tag: '04',
    type: 'bars',
    items: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'VS Code', level: 92 },
      { name: 'Postman', level: 85 },
      { name: 'Vercel', level: 85 },
      { name: 'XAMPP', level: 80 },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Productivity',
    tag: '05',
    type: 'pills',
    description:
      'Modern AI-assisted development tools used to accelerate debugging, architecture exploration, and clean code delivery.',
    items: [
      { name: 'Antigravity' },
      { name: 'Gemini' },
      { name: 'ChatGPT' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    tag: '06',
    type: 'pills',
    description:
      'Foundational engineering practices applied across multi-page commercial websites and full-stack web applications.',
    items: [
      { name: 'Responsive Design' },
      { name: 'CRUD & Auth' },
      { name: 'State Management' },
      { name: 'API Integration' },
      { name: 'Performance Optimization' },
    ],
  },
]
