import { ProjectItem, SkillCategory, TimelineMilestone, SocialLink } from '../types';

export const PERSONAL_INFO = {
  name: 'Vitesh Kachapuram',
  firstName: 'VITESH',
  lastName: 'KACHAPURAM',
  roles: [
    'Full-Stack Developer',
    'Founder & CEO of Loka',
    'AI Builder',
    'Content Creator',
    'Student Entrepreneur'
  ],
  tagline: 'Building the future through AI, products and execution.',
  quote: 'Age is just a variable. Shipping is the constant.',
  aboutHeadline: "I Don't Wait to Grow Up.",
  aboutParagraphs: [
    "I'm Vitesh — a student from India who believes ideas become valuable only when they are built.",
    "While many people wait for the perfect moment, I focus on learning, building, and shipping real products.",
    "I founded Loka, a student-led technology startup focused on solving real-world problems through technology and AI.",
    "Every project I build teaches me something new, and every challenge becomes an opportunity to improve.",
    "I believe age should never define ambition."
  ],
  stats: [
    { label: 'Live Projects', count: '3+', suffix: '' },
    { label: 'Role', count: 'Founder of Loka', suffix: '' },
    { label: 'Identity', count: 'Student Entrepreneur', suffix: '' },
    { label: 'Focus', count: 'AI Builder', suffix: '' }
  ],
  systemInfo: {
    filename: 'SYSTEM_INFO.DAT',
    name: 'Vitesh Kachapuram',
    role: 'Full-Stack Developer',
    company: 'Founder & CEO — Loka',
    location: 'India',
    focus: 'AI • Full Stack • Startups',
    status: 'Open to Collaborate'
  }
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/vitesh-kachapuram/',
    username: 'vitesh-kachapuram',
    iconName: 'Linkedin'
  },
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/vitesh.kacha/',
    username: '@vitesh.kacha',
    iconName: 'Instagram'
  },
  {
    platform: 'X',
    url: 'https://x.com/KachaVitesh',
    username: '@KachaVitesh',
    iconName: 'Twitter'
  },
  {
    platform: 'YouTube',
    url: 'https://www.youtube.com/@vitesh-kacha',
    username: '@vitesh-kacha',
    iconName: 'Youtube'
  },
  {
    platform: 'Fiverr',
    url: 'https://www.fiverr.com/s/2KXQmgV',
    username: 'Fiverr Profile',
    iconName: 'Briefcase'
  },
  {
    platform: 'Email',
    url: 'mailto:viteshkacha@gmail.com',
    username: 'viteshkacha@gmail.com',
    iconName: 'Mail'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'qrify',
    name: 'QRify',
    headline: 'Customisable QR Code Generator',
    description: 'Generate beautiful and fully customisable QR codes with colours, logos, styles and downloadable formats.',
    techStack: ['React'],
    status: 'Live',
    liveDemoUrl: 'https://qrifybyvitesh.netlify.app',
    iconName: 'QrCode',
    highlightColor: '#22D3EE'
  },
  {
    id: 'lovi',
    name: 'Lovi',
    headline: 'AI Voice Assistant',
    description: 'A voice-powered assistant capable of answering questions using AI, speech recognition and web search.',
    techStack: ['React', 'Voice Recognition', 'Wikipedia', 'Search APIs'],
    status: 'Live',
    liveDemoUrl: 'https://lovi-voice-assistant.netlify.app',
    iconName: 'Mic',
    highlightColor: '#2563EB'
  },
  {
    id: 'typematch',
    name: 'TypeMatch',
    headline: 'Typography Tool',
    description: 'Discover modern font combinations instantly for websites, brands and UI design.',
    techStack: ['React'],
    status: 'Live',
    liveDemoUrl: 'https://TypeMatch.netlify.app',
    iconName: 'Type',
    highlightColor: '#8B5CF6'
  },
  {
    id: 'mentra-ai',
    name: 'Mentra AI',
    headline: 'Adaptive AI Learning Intelligence System',
    description: "Adaptive AI Learning Intelligence System for India's students. Personalises education through artificial intelligence, multilingual support, study planning, doubt solving and personalised insights.",
    techStack: ['React', 'Node.js', 'Python', 'MongoDB'],
    status: 'Coming Soon',
    iconName: 'Brain',
    highlightColor: '#F59E0B'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend',
    icon: 'Layout',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Tailwind CSS']
  },
  {
    category: 'Backend',
    icon: 'Server',
    skills: ['Node.js', 'Express.js']
  },
  {
    category: 'Database',
    icon: 'Database',
    skills: ['MongoDB', 'PostgreSQL']
  },
  {
    category: 'Programming',
    icon: 'Code2',
    skills: ['Python']
  },
  {
    category: 'AI',
    icon: 'Sparkles',
    skills: ['OpenAI APIs', 'Prompt Engineering']
  },
  {
    category: 'Creative',
    icon: 'Palette',
    skills: ['Canva', 'Video Editing', 'Content Creation']
  }
];

export const LOKA_INFO = {
  headline: 'LOKA',
  subhead: 'Solutions Built for the Real World.',
  mission: "Build meaningful technology that genuinely improves people's lives.",
  vision: 'Create innovative AI products that empower students and businesses through accessible technology.',
  founder: 'Vitesh Kachapuram',
  flagship: {
    name: 'Mentra AI',
    description: 'Mentra AI is an adaptive learning platform designed to personalise education through artificial intelligence, multilingual support, study planning, doubt solving and personalised insights.',
    techStack: ['React', 'Node.js', 'Python', 'MongoDB'],
    target: '250M+ Students',
    pricing: '₹99–299 per month'
  }
};

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  { year: '2024', title: 'Started Learning Web Development', description: 'Embarked on coding journey' },
  { year: '2025', title: 'Started Content Creation', description: 'Sharing tech & AI insights' },
  { year: '2025–2026', title: 'Built QRify', description: 'Released customisable QR generator' },
  { year: '2025–2026', title: 'Built Lovi', description: 'Released voice-powered AI assistant' },
  { year: '2025–2026', title: 'Built TypeMatch', description: 'Released font combination discovery tool' },
  { year: 'April 2026', title: 'Founded Loka', description: 'Launched student-led tech startup', active: true },
  { year: '2026', title: 'Building Mentra AI', description: 'Developing adaptive AI learning system for students' },
  { year: 'Present', title: 'Building the Future.', description: 'Shipping impactful real-world software' }
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'loka', label: 'Loka' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' }
];
