/**
 * ─────────────────────────────────────────────────────────────
 *  CODENSTACK — SITE CONFIG
 *  Edit everything about the site from this one file:
 *  products, links, services, tech stack, founder bio, contact.
 *  Lines marked "REPLACE" are placeholders you should update.
 * ─────────────────────────────────────────────────────────────
 */

export type ProductIcon = 'users' | 'bag' | 'voice' | 'target'

export interface Product {
  id: string
  title: string
  subtitle: string
  /** Short, ~2 line description shown on the card */
  description: string
  /** Longer description shown in the "View Details" dialog */
  details: string
  url: string
  icon: ProductIcon
  tags: string[]
  /** First 3 are shown on the card, all are shown in details */
  features: string[]
  credentials: { email: string; password: string }
  /**
   * REPLACE: path to a real screenshot, e.g. '/screenshots/voice-agent.webp'
   * (put the file in /public/screenshots). Leave empty to show the
   * built-in illustrated placeholder.
   */
  image?: string
  accent: 'mint' | 'iris'
  /** Mark this product as the flagship / featured solution */
  featured?: boolean
}

export interface ContactConfig {
  email: string
  /** Leave empty to hide the link. Set to a full URL to show it. */
  linkedin: string
  /** Leave empty to hide the link. Set to a full URL to show it. */
  github: string
  replyTime: string
  /**
   * Optional form endpoint. Leave empty to fall back to a mailto: link.
   * Either:
   *  - Formspree:  'https://formspree.io/f/YOUR_FORM_ID'
   *  - Web3Forms:  'https://api.web3forms.com/submit' and set web3formsKey below
   */
  formEndpoint: string
  /** Only needed if you use Web3Forms (public access key). */
  web3formsKey: string
  projectTypes: string[]
}

const contact: ContactConfig = {
  email: 'ayush.vishnoi@codenstack.in',
  linkedin: '',
  github: '',
  replyTime: 'Typically replies within 24 hours',
  formEndpoint: '',
  web3formsKey: '',
  projectTypes: [
    'AI Voice Agent',
    'AI Agent / Automation',
    'Custom SaaS Application',
    'CRM / Business Management',
    'E-Commerce Platform',
    'Workforce Management Platform',
    'Custom Web Application',
    'Something else',
  ],
}

export const site = {
  name: 'Codenstack',
  tagline: 'AI · Automate · Build · Scale',
  domain: 'codenstack.in',
  url: 'https://codenstack.in',

  /**
   * Brand files live in /public/brand (icon .svg/.png, animated .svg/.gif, full logo .png).
   */
  logo: {
    icon: '/brand/codenstack-icon.svg',
    animated: '/brand/codenstack-animated.svg',
    full: '/brand/codenstack-logo.png',
  },

  contact,
} as const

/** Pages in the main navigation (each is a separate route) */
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'How We Work', to: '/process' },
  { label: 'Tech Stack', to: '/tech' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

/** ── HOME: what we stand for ── */
export const principles = [
  {
    icon: 'users',
    title: 'Talk to the person writing your code',
    description: 'No account managers or hand-offs. You get a direct line to the developer building your product.',
  },
  {
    icon: 'clock',
    title: 'Progress you can see every week',
    description: 'A live preview link from early on and regular check-ins, so there are never surprises at the end.',
  },
  {
    icon: 'lock',
    title: 'You own what we build',
    description: 'Source code, accounts and documentation are handed over to you. No lock-in.',
  },
  {
    icon: 'rocket',
    title: 'We stay after launch',
    description: 'Shipping is the start, not the end. We remain available for fixes, changes and new features.',
  },
]

/** ── PRODUCTS / LIVE DEMOS ─────────────────────────────────── */
/** Order: 1. AI Voice Agent  2. CustomerIQ (AI/CRM)  3. E-commerce  4. Workforce Platform */
export const products: Product[] = [
  {
    id: 'voice',
    title: 'AI Voice Agents',
    subtitle: 'Conversational Automation',
    description:
      'Intelligent conversational agents designed to automate customer interactions, capture business enquiries, qualify leads and streamline communication workflows.',
    details:
      'A full voice automation stack combining speech-to-text, an LLM reasoning layer and text-to-speech into a low-latency conversation loop. The agent follows your business rules, captures structured data from every call and hands off to a human when needed.',
    url: 'https://voice.codenstack.in',
    icon: 'voice',
    tags: ['Python', 'FastAPI', 'LLM', 'WebSockets'],
    features: [
      'Natural voice conversations in real time',
      'Inbound call automation & lead qualification',
      'Custom knowledge base & business rules',
      'Conversation summaries & CRM integration',
    ],
    credentials: { email: 'demo@codenstack.in', password: 'demo1234' },
    image: '',
    accent: 'mint',
    featured: true,
  },
  {
    id: 'customeriq',
    title: 'CustomerIQ',
    subtitle: 'Customer Intelligence & CRM Engine',
    description:
      'Turns raw customer and transaction data into actionable segments, churn signals and clear dashboards that drive smarter business decisions.',
    details:
      'CustomerIQ ingests customer and transaction data, builds behavioural segments (RFM and beyond), highlights customers at risk of churning and presents everything in an interactive analytics dashboard — giving your team a clear picture of who to focus on and why.',
    url: 'https://customeriq.codenstack.in',
    icon: 'target',
    tags: ['Python', 'Pandas', 'SQL', 'React'],
    features: [
      'Automatic customer segmentation',
      'Churn-risk and lifetime-value signals',
      'Interactive analytics dashboard',
      'CSV / database data import',
    ],
    credentials: { email: 'demo@codenstack.in', password: 'demo1234' },
    image: '',
    accent: 'iris',
  },
  {
    id: 'shop',
    title: 'E-Commerce Platform',
    subtitle: 'Modern Digital Commerce',
    description:
      'A fast, mobile-first online store with product catalogue, cart, checkout and an admin panel to manage orders and inventory at scale.',
    details:
      'A complete commerce stack: a performant storefront for customers and a back-office for the store owner. Includes catalogue management, inventory tracking, order lifecycle and payment-ready checkout — built for growth.',
    url: 'https://shop.codenstack.in',
    icon: 'bag',
    tags: ['Next.js', 'MongoDB', 'Stripe-ready', 'Tailwind'],
    features: [
      'Product catalogue with search & filters',
      'Cart, checkout and order tracking',
      'Admin panel for inventory & orders',
      'SEO-friendly, responsive storefront',
    ],
    credentials: { email: 'demo@codenstack.in', password: 'demo1234' },
    image: '',
    accent: 'iris',
  },
  {
    id: 'workforce',
    title: 'Workforce Management Platform',
    subtitle: 'Intelligent Workforce Management',
    description:
      'A unified digital platform designed to streamline employee management, recruitment, attendance tracking and workforce operations through intelligent automation.',
    details:
      'A customisable workforce management solution that replaces fragmented spreadsheets with a single source of truth. Covers employee records, recruitment pipelines, attendance and leave management, workforce analytics and role-based access — built to scale with your organisation.',
    url: 'https://hrms.codenstack.in',
    icon: 'users',
    tags: ['React', 'Node.js', 'PostgreSQL', 'JWT'],
    features: [
      'Employee & workforce management',
      'Recruitment & onboarding workflows',
      'Attendance, leave requests & approvals',
      'Workforce analytics & reporting',
    ],
    credentials: { email: 'demo@codenstack.in', password: 'demo1234' },
    image: '',
    accent: 'mint',
  },
]

/** ── SERVICES ──────────────────────────────────────────────── */
/** Order mirrors the brand priority: AI first, workforce last */
export const services = [
  {
    icon: 'voice',
    title: 'AI Voice Agents',
    description:
      'Intelligent voice agents that automate inbound calls, qualify leads, handle FAQs and book appointments — so your team focuses on work that matters.',
    points: ['Inbound call automation', 'Lead qualification & capture', 'CRM & API integration'],
  },
  {
    icon: 'sparkle',
    title: 'AI Agents & Intelligent Automation',
    description:
      'Custom AI-powered systems that automate repetitive tasks, connect business applications, process information and streamline complex workflows end-to-end.',
    points: ['Agentic AI & multi-agent systems', 'LLM & RAG integrations', 'Workflow & document automation'],
  },
  {
    icon: 'server',
    title: 'Custom SaaS Applications',
    description:
      'Scalable, secure and fully customisable cloud-based applications built around your unique business requirements and designed to grow with you.',
    points: ['React / Next.js frontends', 'Auth, roles & permissions', 'API-first architecture'],
  },
  {
    icon: 'target',
    title: 'CRM & Business Management',
    description:
      'Intelligent customer management platforms designed to streamline sales pipelines, lead management and customer relationships in one unified view.',
    points: ['Customer segmentation & analytics', 'Sales pipeline management', 'Reports & data exports'],
  },
  {
    icon: 'bag',
    title: 'E-Commerce Solutions',
    description:
      'Modern digital commerce platforms designed around seamless customer experiences, efficient business operations and scalable, maintainable architecture.',
    points: ['Storefront & admin panel', 'Inventory & order management', 'Payment-ready checkout'],
  },
  {
    icon: 'users',
    title: 'Workforce Management Platforms',
    description:
      'Customisable workforce management solutions that replace spreadsheets with intelligent automation for employee records, attendance and operations.',
    points: ['Employee & recruitment management', 'Attendance & leave automation', 'Workforce analytics'],
  },
  {
    icon: 'code',
    title: 'Custom Web Application Development',
    description:
      'Production-ready web applications built to be fast, secure and easy to maintain — from internal business tools to customer-facing products.',
    points: ['Full-stack web development', 'Third-party integrations', 'Responsive by default'],
  },
] as const

/** ── TECH STACK ── */
export const techStack: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Python', 'FastAPI', 'REST APIs'] },
  { group: 'Data', items: ['SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Pandas'] },
  {
    group: 'AI & Voice',
    items: ['OpenAI API', 'LLMs', 'Speech-to-Text', 'Text-to-Speech', 'WebSockets'],
  },
  { group: 'DevOps', items: ['Git', 'Docker', 'Vercel', 'Render', 'GitHub Actions'] },
]

/** ── HOW WE WORK ───────────────────────────────────────────── */
export const process = [
  {
    icon: 'search',
    title: 'Discover',
    description: 'A short call to understand your business, users and goals. You get a clear scope and estimate.',
  },
  {
    icon: 'pen',
    title: 'Design',
    description: 'Wireframes and a clickable flow, so you see exactly what you are getting before code is written.',
  },
  {
    icon: 'terminal',
    title: 'Build',
    description: 'Iterative development with a live preview link and regular check-ins — no black boxes.',
  },
  {
    icon: 'rocket',
    title: 'Deploy & Support',
    description: 'We ship to production, hand over the code and stay around for fixes and improvements.',
  },
] as const

/** ── ABOUT ── */
export const founder = {
  name: 'Ayush Vishnoi',
  role: 'Founder & Developer',
  photo: '', // REPLACE: e.g. '/ayush.webp' (put the file in /public)
  bio: [
    'Codenstack is run by Ayush Vishnoi, a full-stack developer and AI engineer who builds real, production-ready software — from intelligent AI voice agents to custom SaaS applications and business automation systems.',
    'Every solution on this page is something I designed, engineered and deployed myself. I work directly with each client, so you always talk to the person building your product.',
  ],
}

/**
 * Stats are derived from real data above — nothing invented.
 */
export const stats = [
  { value: '4', label: 'Step delivery process' },
  { value: '24h', label: 'Typical reply time' },
  {
    value: String(techStack.reduce((n, g) => n + g.items.length, 0)),
    label: 'Technologies in our stack',
  },
]
