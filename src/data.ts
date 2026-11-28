// ─── Site ────────────────────────────────────────────────────────
export const SITE = {
  name: 'Leia Yun',
  email: 'sy3544@nyu.edu',
  resumePath: 'https://drive.google.com/file/d/1qm-EaJg0X32yqbZfeX1Ird_6rhEQ9duP/view?usp=sharing',
  photo: '/images/leia.webp',
  photoHalftone: '/images/leia-dots.png',
  tagline: 'ai & product engineer, turning ideas into impact',
};

export const SOCIAL_LINKS = [
  { label: 'Google Calendar', href: 'https://calendar.app.google/5rBHXUaq3xepp9Ne9' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leia-yun-s/' },
  { label: 'GitHub', href: 'https://github.com/leiassyun' },
];

// ─── Experience ──────────────────────────────────────────────────
export interface ExperienceItem {
  company: string;
  url?: string;
  logo?: string;
  // Background of the logo tile; matches the logo's own background so the smaller logo blends in.
  tile?: string;
  role: string;
  date: string;
  subtitle?: string;
  detailPath: string;
  tags?: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'TikTok',
    detailPath: '/work/tiktok',
    url: 'https://lifeattiktok.com/',
    logo: '/images/tiktok-logo.png',
    tile: '#000000',
    role: 'Client Solutions Manager Intern',
    date: 'May-Aug 2026',
    subtitle: 'Found bottlenecks in repetitive Sales workflows and built AI systems that saved time and drove better decisions',
    tags: ['AI Workflow Automation', 'Internal Tooling', 'Cross-functional Builder', '170+ Daily Adoption'],
  },
  {
    company: 'Planfit',
    url: 'https://planfit.ai/en',
    logo: '/images/planfit-logo.png',
    tile: '#202127',
    role: 'Product Engineer Intern',
    date: 'Mar–Dec 2025',
    subtitle: 'Owned product problems end to end — from discovery through design, engineering, launch, and iteration',
    detailPath: '/work/planfit',
    tags: ['0→1 Product', '4M+ Users', '+8% Subscription', 'End-to-End Ownership', 'Claude Code', 'Amplitude'],
  },
  {
    company: 'Parachute',
    logo: '/images/parachute-logo.jpeg',
    tile: '#13144a',
    role: 'AI Engineer Intern',
    date: 'Mar–Jun 2024',
    subtitle: 'Built resume classification and RAG pipelines for an AI career coaching platform',
    detailPath: '/work/parachute',
    tags: ['AI Infra from Zero', 'RAG Pipeline', 'Resume Classifier', 'LangChain', 'GPT API'],
  },
];

// ─── Projects ────────────────────────────────────────────────────
export interface ProjectItem {
  name: string;
  // Product site; the name on the homepage links here while the row opens the detail page.
  url?: string;
  sub: string;
  tags?: string[];
  detailPath: string;
  cover?: string;
  // Background of the logo tile; matches the logo's own background so the smaller logo blends in.
  tile?: string;
  // Animated image shown at the top of the detail page; falls back to cover.
  hero?: string;
  // Hidden from the homepage list and nav menu; the detail page still works by URL.
  hidden?: boolean;
  // Listed on the homepage but with no detail page: the row does not open anything.
  closed?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    name: 'ShipShape',
    sub: 'Connects builders with industry experts for 1:1 feedback to validate ideas and build better products.',
    tags: ['Builder Community'],
    detailPath: '/work/shipshape',
    cover: '/images/shipshape-icon-dark.png',
    tile: '#1f2637',
    closed: true,
  },
  {
    name: 'SignalBridge',
    url: 'https://lnkd.in/p/gEFDZYyD',
    sub: 'Won 1st at a national case competition (BNP Paribas x NYU PMC) by fixing how bankers find the right expert for each client.',
    tags: ['Product Competition'],
    detailPath: '/work/signalbridge',
    cover: '/images/signalbridge-icon.svg',
    tile: '#ffffff',
    closed: true,
  },
  {
    name: 'Cabine',
    url: 'https://cabine-j7p.pages.dev',
    sub: 'An AI-powered Chrome extension that lets shoppers visualize new pieces with their own wardrobe before buying.',
    tags: ['AI Virtual Styling', '0→1 Product', 'In Progress'],
    detailPath: '/work/cabine',
    cover: '/images/cabine-mark.png',
    tile: '#f4f5f8',
    hero: '/images/cabine-hero.webp',
  },
  {
    name: 'myIndigo',
    url: 'https://github.com/yunLeia/indigo-ai-agent',
    sub: 'Detects important environmental sounds and delivers real-time smartwatch alerts for deaf and hard-of-hearing users.',
    tags: ['Accessibility Tech', 'Gemini 2.5 Flash', 'Google ADK', 'Hackathon'],
    detailPath: '/work/indigo',
    cover: '/images/myindigo-watch-thumbnail.png',
    tile: '#8d9096',
    hero: '/images/indigo-hero.webp',
  },
  {
    name: 'CulinAI',
    url: 'https://github.com/leiassyun/CulinAI',
    sub: 'Turns photos of your fridge or ingredients into personalized recipes, making it easier to cook with what you have.',
    tags: ['Multimodal AI', 'Food Waste Reduction', 'LLaVA', 'SDXL-Turbo'],
    detailPath: '/work/culinai',
    cover: '/images/culinai-mark.png',
    tile: '#fdf6ed',
    hero: '/images/culinai-hero.webp',
  },
];

// ─── Nav ─────────────────────────────────────────────────────────
export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  items?: NavSubItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  {
    label: 'Experience',
    href: '#experience',
    items: [
      { label: 'TikTok', href: '/work/tiktok' },
      { label: 'Planfit', href: '/work/planfit' },
      { label: 'Parachute', href: '/work/parachute' },
    ],
  },
  {
    label: 'Projects',
    href: '#projects',
    items: PROJECTS.filter((project) => !project.hidden && !project.closed).map((project) => ({ label: project.name, href: project.detailPath })),
  },
  { label: 'Shelf', href: '#shelf' },
  { label: 'Contact', href: '#contact' },
];
