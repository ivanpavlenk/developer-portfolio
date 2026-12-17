import { technologyCategories, type Technology } from '@/shared/config';
import type { Project } from '../model/project.types';

const dartsCover = {
  src: '/images/projects/darts/cover.webp',
  alt: 'Darts real-time sports widgets on a broadcast phone view',
  width: 858,
  height: 660,
} as const;

const daznCover = {
  src: '/images/projects/dazn/cover.webp',
  alt: 'DAZN low-latency sports streaming across retail screens',
  width: 885,
  height: 710,
} as const;

const oneRetailCover = {
  src: '/images/projects/oneretail/cover.webp',
  alt: 'OneRetail electronic program guide with live sports channels',
  width: 1024,
  height: 564,
} as const;

const bookingsCover = {
  src: '/images/projects/bookings-cms/cover.webp',
  alt: 'Bookings CMS table for sports event bookings and broadcast rights',
  width: 1248,
  height: 690,
} as const;

const autoServiceCover = {
  src: '/images/projects/autoservice-crm/cover.webp',
  alt: 'AutoService CRM dashboard with appointments, work orders, and workshop bays',
  width: 1163,
  height: 598,
} as const;

const legalResearchCover = {
  src: '/images/projects/legal-research-assistant/cover.webp',
  alt: 'Legal research assistant with a case description, relevant court decisions, and case analysis',
  width: 1261,
  height: 627,
} as const;

const frontendTechLead = 'Frontend Tech Lead';
const fullstack = 'Fullstack';

export const projects = [
  {
    slug: 'darts',
    title: 'Darts — Real-Time Sports Widgets',
    role: frontendTechLead,
    category: 'Sports Technology',
    type: 'Commercial Project',
    company: 'iGameMedia',
    summary:
      'Real-time sports widgets for live darts broadcasts, featuring dynamic dartboard visualization, live scores, player statistics, and interactive video overlays.',
    features: [
      'Real-time match score updates',
      'Dynamic dartboard visualization using D3.js and SVG',
      'Live dart throw and hit position visualization',
      'Real-time player statistics',
      'Interactive player performance comparison',
      'Dynamic scoreboards and match progress indicators',
      'Live broadcast graphics and video overlays',
      'Real-time data synchronization via WebSockets',
      'Reusable and independently configurable sports widgets',
      'Smooth animations and transitions for live data updates',
      'Performance-optimized rendering for high-frequency data updates',
      'Integration with live sports data feeds',
    ],
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'D3.js', 'SVG', 'SignalR', 'WebSockets'],
    cover: dartsCover,
    gallery: [dartsCover],
  },
  {
    slug: 'dazn',
    title: 'DAZN — Low-Latency Sports Streaming',
    role: frontendTechLead,
    category: 'IPTV & Sports Streaming',
    type: 'Commercial Project',
    company: 'iGameMedia',
    client: 'DAZN',
    summary:
      'A scalable IPTV solution for delivering low-latency HD sports broadcasts to retail sportsbooks. The platform supports multichannel streaming through Amino set-top boxes, serving over 1,300 retail locations across Germany and Austria.',
    features: [
      'Low-latency HD live sports streaming',
      'Multichannel IPTV content delivery',
      'HLS and Low-Latency HLS (LL-HLS) playback',
      'Real-time streaming status monitoring',
      'Dynamic channel switching',
      'Adaptive bitrate streaming',
      'Video buffering and latency optimization',
      'Automatic stream recovery and playback error handling',
      'Amino set-top box integration',
      'Embedded device compatibility',
      'Performance and memory optimization for resource-constrained devices',
      'Large-scale content distribution across retail betting locations',
    ],
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'HLS.js', 'LL-HLS', 'IPTV', 'Amino STB'],
    cover: daznCover,
    gallery: [daznCover],
  },
  {
    slug: 'oneretail',
    title: 'OneRetail — Sports IPTV & Electronic Program Guide',
    role: frontendTechLead,
    category: 'IPTV & Sports Streaming',
    type: 'Commercial Project',
    company: 'iGameMedia',
    summary:
      'A sports IPTV application designed for retail betting shops, providing low-latency live streaming, an interactive Electronic Program Guide (EPG), real-time event schedules, and remote-control navigation on Amino set-top boxes.',
    overview: [
      'OneRetail is an IPTV application designed to deliver live sports content to retail betting shops through Amino set-top boxes.',
      'The application provides an interactive Electronic Program Guide (EPG), allowing users to browse sports channels, view upcoming and live events, preview video streams, and switch between broadcasts using a TV remote control.',
      'The main objective of the project is to provide reliable, low-latency sports streaming and a responsive television interface while operating within the strict hardware and memory limitations of embedded devices.',
    ],
    features: [
      'Interactive Electronic Program Guide (EPG)',
      'Low-latency live sports streaming',
      'Dynamic timeline and channel schedules',
      'Live video preview',
      'Real-time event status updates',
      'Multichannel navigation',
      'TV remote control navigation',
      'Fullscreen video playback',
      'Device authentication and authorization',
      'Amino STB API integration',
      'Performance and memory optimization for embedded devices',
    ],
    stack: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'HLS.js',
      'LL-HLS',
      'SignalR',
      'REST API',
      'SCSS',
      'Amino SDK',
      'IPTV',
    ],
    cover: oneRetailCover,
    gallery: [oneRetailCover],
  },
  {
    slug: 'bookings-cms',
    title: 'Bookings CMS — Sports Content & Rights Management',
    role: frontendTechLead,
    category: 'Enterprise Software · Sports Technology',
    type: 'Commercial Project',
    company: 'iGameMedia',
    summary:
      'An enterprise content management platform for managing sports event bookings, broadcasting rights, content distribution, and resource allocation across betting operators and rights holders.',
    overview: [
      'Bookings CMS is an enterprise platform designed to streamline the management and distribution of live sports content between rights holders, betting operators, and content providers.',
      'The platform provides centralized management of sports events, broadcast rights, event bookings, streaming resources, and user permissions.',
      'It enables operators to book sporting events, rights holders to manage content availability and distribution rights, and administrators to control platform operations through a comprehensive management interface.',
    ],
    features: [
      'Sports event and booking management',
      'Broadcasting rights management',
      'Bulk rights assignment',
      'Operator and rights holder management',
      'Role-based access control',
      'Granular page and action permissions',
      'Streaming and ingest resource management',
      'Advanced filtering and sorting',
      'Large-scale data tables with virtualization',
      'Infinite scrolling',
      'CSV data export',
      'Audit logs and activity tracking',
    ],
    stack: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'React Router',
      'Axios',
      'Semantic UI',
      'SCSS',
      'React Window',
      'REST API',
      'Vite',
    ],
    cover: bookingsCover,
    gallery: [bookingsCover],
  },
  {
    slug: 'autoservice-crm',
    title: 'AutoService CRM',
    role: fullstack,
    category: 'Automotive · Artificial Intelligence',
    summary:
      'AutoService CRM is an AI-powered management system designed to automate the daily operations of automotive repair shops, including customer and vehicle management, appointment scheduling, work orders, employee assignments, and service history tracking.',
    overview: [
      'AutoService CRM is an AI-powered management system designed to automate the daily operations of automotive repair shops, including customer and vehicle management, appointment scheduling, work orders, employee assignments, and service history tracking.',
      'The project focuses on backend architecture, relational database design, complex business workflows, and artificial intelligence integration.',
      'The integrated AI assistant enables employees to generate business reports using natural language, retrieve operational data through conversational queries, and create service appointments using voice commands.',
      'The primary objective is to reduce manual data entry, simplify access to business information, and automate routine administrative tasks.',
    ],
    stack: [
      'Node.js',
      'NestJS',
      'TypeScript',
      'OpenAI API',
      'LLM Integration',
      'Function Calling',
      'Structured Outputs',
      'Speech-to-Text',
      'PostgreSQL',
      'TypeORM',
      'Redis',
      'REST API',
      'OpenAPI',
      'Swagger',
      'JWT',
      'RBAC',
      'BullMQ',
      'WebSockets',
      'Socket.IO',
      'Docker',
      'GitHub Actions',
      'Vitest',
      'Supertest',
      'React',
      'React Native',
      'Expo',
      'Tailwind CSS',
    ],
    cover: autoServiceCover,
    gallery: [autoServiceCover],
  },
  {
    slug: 'legal-research-assistant',
    title: 'Legal Research Assistant — AI-Powered Case Law Analysis',
    role: fullstack,
    category: 'LegalTech · Artificial Intelligence',
    focus: 'Backend Development · AI Integration · Document Processing',
    summary:
      'An AI-powered legal research platform that aggregates judicial decisions from public APIs, combines full-text and semantic search to identify relevant court cases, analyzes judicial rulings, and generates legal documents using predefined templates.',
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'REST API',
      'MongoDB Atlas',
      'Mongoose',
      'Atlas Search',
      'Atlas Vector Search',
      'OpenAI API',
      'RAG',
      'Embeddings',
      'Hybrid Search',
      'Docxtemplater',
      'Data Aggregation',
      'DOCX Generation',
    ],
    architectureTitle: 'Data Processing & AI Architecture',
    architecture: 'Proposed data processing and retrieval architecture',
    challengesTitle: 'Key Engineering Challenges',
    challenges: [
      {
        challenge: 'External API Integration',
        solution: 'Aggregation and normalization of judicial records',
      },
      {
        challenge: 'Large Document Collections',
        solution: 'Document-oriented storage with MongoDB Atlas',
      },
      {
        challenge: 'Search Relevance',
        solution: 'Full-text and semantic search',
      },
      {
        challenge: 'Semantic Similarity',
        solution: 'Vector embeddings and similarity search',
      },
      {
        challenge: 'AI Context Retrieval',
        solution: 'Retrieval-Augmented Generation (RAG)',
      },
      {
        challenge: 'AI Hallucinations',
        solution: 'Grounding responses in retrieved judicial decisions and source references',
      },
      {
        challenge: 'Document Automation',
        solution: 'Template-based legal document generation',
      },
    ],
    cover: legalResearchCover,
    gallery: [legalResearchCover],
  },
] as const satisfies readonly Project[];

const technologyByName = new Map(
  technologyCategories.flatMap((category) =>
    category.technologies.map((technology) => [technology.name, technology] as const),
  ),
);

export function technologiesFor(names: readonly string[]): Technology[] {
  return names.map((name) => technologyByName.get(name) ?? { name, color: '#909090' });
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
