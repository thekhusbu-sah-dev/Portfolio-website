import portraitImg from '../assets/khusbu-portrait.jpg'
import problemSolverImg from '../assets/khusbu-problem-solver.jpg'
import uiUxImg from '../assets/khusbu-ui-ux.jpg'

export const ABOUT_CARDS = [
  {
    id: 'fullstack',
    label: 'Full-Stack Dev',
    alt: 'Khusbu Sah — Full-Stack Developer portrait',
    src: portraitImg,
    objectClass: 'about__card-img--portrait',
  },
  {
    id: 'problem-solver',
    label: 'Problem Solver',
    alt: 'Khusbu Sah — Problem Solver at workspace desk',
    src: problemSolverImg,
    objectClass: 'about__card-img--portrait',
  },
  {
    id: 'ui-ux',
    label: 'UI/UX & Frontend',
    alt: 'Khusbu Sah — UI/UX & Frontend portrait',
    src: uiUxImg,
    objectClass: 'about__card-img--portrait',
  },
  {
    id: 'learner',
    label: 'Continuous Learner',
    alt: 'Coding in a warm casual workspace',
    src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80',
    objectClass: '',
  },
  {
    id: 'enthusiast',
    label: 'Tech Enthusiast',
    alt: 'Collaborating at a hackathon and tech meetup',
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80',
    objectClass: '',
  },
]

export const ABOUT_METRICS = [
  {
    value: '2+',
    label: 'Years Experience',
    sublabel: '(Full-Stack Web Dev)',
  },
  {
    value: '10+',
    label: 'Core Technologies',
    sublabel: '(React, Node, MongoDB)',
  },
  {
    value: '100%',
    label: 'Responsive UI',
    sublabel: '(Mobile-First Builds)',
  },
  {
    value: '99.9%',
    label: 'Clean & Optimized',
    sublabel: '(Performance Focused)',
  },
]

export const ABOUT_SKILLS = [
  'React.js',
  'Node.js',
  'Next.js',
  'MongoDB',
  'Tailwind CSS',
  'Python',
  'REST APIs',
]
