import type { IconType } from 'react-icons';
import {
  SiClaude,
  SiCss,
  SiCursor,
  SiD3,
  SiDocker,
  SiEslint,
  SiExpo,
  SiExpress,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGitlab,
  SiGnubash,
  SiGooglechrome,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiJquery,
  SiLighthouse,
  SiLinux,
  SiMantine,
  SiMongodb,
  SiMongoose,
  SiMui,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNuxt,
  SiPostgresql,
  SiPrettier,
  SiRabbitmq,
  SiRadixui,
  SiReact,
  SiReacthookform,
  SiRedis,
  SiRedux,
  SiReduxsaga,
  SiSass,
  SiSemanticuireact,
  SiSequelize,
  SiSocketdotio,
  SiStorybook,
  SiSwr,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypeorm,
  SiTypescript,
  SiVite,
  SiVitest,
  SiVuedotjs,
  SiWebpack,
  SiZod,
} from 'react-icons/si';

export type Technology = {
  name: string;
  color: string;
  icon?: IconType;
};

export type TechnologyCategory = {
  id: string;
  title: string;
  technologies: readonly Technology[];
};

const neutral = '#909090';

export const technologyCategories: readonly TechnologyCategory[] = [
  {
    id: 'core',
    title: 'Core',
    technologies: [
      { name: 'JavaScript', color: '#F7DF1E', icon: SiJavascript },
      { name: 'TypeScript', color: '#3178C6', icon: SiTypescript },
      { name: 'HTML5', color: '#E34F26', icon: SiHtml5 },
      { name: 'CSS3', color: '#663399', icon: SiCss },
      { name: 'SCSS', color: '#CC6699', icon: SiSass },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    technologies: [
      { name: 'React', color: '#61DAFB', icon: SiReact },
      { name: 'React Native', color: '#61DAFB', icon: SiReact },
      { name: 'Expo', color: '#000020', icon: SiExpo },
      { name: 'Next.js', color: '#000000', icon: SiNextdotjs },
      { name: 'Vue.js', color: '#4FC08D', icon: SiVuedotjs },
      { name: 'Nuxt.js', color: '#00DC82', icon: SiNuxt },
      { name: 'jQuery', color: '#0769AD', icon: SiJquery },
    ],
  },
  {
    id: 'state',
    title: 'State Management',
    technologies: [
      { name: 'Redux Toolkit', color: '#764ABC', icon: SiRedux },
      { name: 'Redux Saga', color: '#999999', icon: SiReduxsaga },
      { name: 'Redux Thunk', color: '#764ABC' },
      { name: 'RTK Query', color: '#764ABC' },
      { name: 'Zustand', color: neutral },
      { name: 'SWR', color: '#000000', icon: SiSwr },
    ],
  },
  {
    id: 'forms',
    title: 'Forms & Validation',
    technologies: [
      { name: 'React Hook Form', color: '#EC5990', icon: SiReacthookform },
      { name: 'Zod', color: '#408AFF', icon: SiZod },
    ],
  },
  {
    id: 'ui',
    title: 'UI & Styling',
    technologies: [
      { name: 'Tailwind CSS', color: '#06B6D4', icon: SiTailwindcss },
      { name: 'Material UI', color: '#007FFF', icon: SiMui },
      { name: 'Mantine', color: '#339AF0', icon: SiMantine },
      { name: 'Semantic UI React', color: '#00B5AD', icon: SiSemanticuireact },
      { name: 'Radix UI', color: '#161618', icon: SiRadixui },
      { name: 'Storybook', color: '#FF4785', icon: SiStorybook },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    technologies: [
      { name: 'Node.js', color: '#5FA04E', icon: SiNodedotjs },
      { name: 'NestJS', color: '#E0234E', icon: SiNestjs },
      { name: 'Express.js', color: '#0A0A0A', icon: SiExpress },
    ],
  },
  {
    id: 'database',
    title: 'Database & ORM',
    technologies: [
      { name: 'PostgreSQL', color: '#4169E1', icon: SiPostgresql },
      { name: 'MongoDB', color: '#47A248', icon: SiMongodb },
      { name: 'Redis', color: '#FF4438', icon: SiRedis },
      { name: 'TypeORM', color: '#FE0803', icon: SiTypeorm },
      { name: 'Sequelize', color: '#52B0E7', icon: SiSequelize },
      { name: 'Mongoose', color: '#880000', icon: SiMongoose },
    ],
  },
  {
    id: 'api',
    title: 'API & Real-time',
    technologies: [
      { name: 'REST API', color: neutral },
      { name: 'GraphQL', color: '#E10098', icon: SiGraphql },
      { name: 'WebSockets', color: neutral },
      { name: 'SignalR', color: neutral },
      { name: 'Socket.IO', color: '#010101', icon: SiSocketdotio },
    ],
  },
  {
    id: 'messaging',
    title: 'Messaging & Queues',
    technologies: [
      { name: 'RabbitMQ', color: '#FF6600', icon: SiRabbitmq },
      { name: 'BullMQ', color: neutral },
    ],
  },
  {
    id: 'visualization',
    title: 'Data Visualization & Media',
    technologies: [
      { name: 'D3.js', color: '#F9A03C', icon: SiD3 },
      { name: 'Google Charts', color: neutral },
      { name: 'Rumble Charts', color: neutral },
      { name: 'HLS.js', color: neutral },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    technologies: [
      { name: 'Jest', color: '#C21325', icon: SiJest },
      { name: 'Vitest', color: '#00FF74', icon: SiVitest },
      { name: 'React Testing Library', color: '#E33332', icon: SiTestinglibrary },
    ],
  },
  {
    id: 'build',
    title: 'Build & Code Quality',
    technologies: [
      { name: 'Vite', color: '#9135FF', icon: SiVite },
      { name: 'Webpack', color: '#8DD6F9', icon: SiWebpack },
      { name: 'ESLint', color: '#4B32C3', icon: SiEslint },
      { name: 'Prettier', color: '#F7B93E', icon: SiPrettier },
      { name: 'Husky', color: neutral },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Tools',
    technologies: [
      { name: 'Docker', color: '#2496ED', icon: SiDocker },
      { name: 'Git', color: '#F03C2E', icon: SiGit },
      { name: 'GitHub', color: '#181717', icon: SiGithub },
      { name: 'GitLab', color: '#FC6D26', icon: SiGitlab },
      { name: 'GitHub Actions', color: '#2088FF', icon: SiGithubactions },
      { name: 'Linux', color: '#FCC624', icon: SiLinux },
      { name: 'Bash', color: '#4EAA25', icon: SiGnubash },
    ],
  },
  {
    id: 'performance',
    title: 'Performance',
    technologies: [
      { name: 'Lighthouse', color: '#F44B21', icon: SiLighthouse },
      { name: 'Chrome DevTools', color: '#4285F4', icon: SiGooglechrome },
      { name: 'React Profiler', color: '#61DAFB' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Development',
    technologies: [
      { name: 'Cursor', color: '#000000', icon: SiCursor },
      { name: 'Claude', color: '#D97757', icon: SiClaude },
      { name: 'OpenAI API', color: neutral },
      { name: 'RAG', color: neutral },
    ],
  },
];

const featuredTechnologyNames = [
  'React',
  'TypeScript',
  'Next.js',
  'Redux Toolkit',
  'Node.js',
  'NestJS',
  'PostgreSQL',
  'Redis',
  'RabbitMQ',
  'GraphQL',
  'Docker',
  'Tailwind CSS',
] as const;

const technologyByName = new Map(
  technologyCategories
    .flatMap((category) => category.technologies)
    .map((technology) => [technology.name, technology]),
);

export const featuredTechnologies = featuredTechnologyNames.map((name) => {
  const technology = technologyByName.get(name);

  if (technology === undefined) {
    throw new Error(`Unknown core technology: ${name}`);
  }

  return technology;
});
