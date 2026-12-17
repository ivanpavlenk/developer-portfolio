import type { IconType } from 'react-icons';
import {
  LuAppWindow,
  LuArrowRightLeft,
  LuFileCode,
  LuGauge,
  LuGitBranch,
  LuGitPullRequest,
  LuGraduationCap,
  LuLayers,
  LuScale,
  LuShieldCheck,
  LuUserRoundSearch,
  LuUsers,
  LuWorkflow,
} from 'react-icons/lu';

export type Competency = {
  title: string;
  icon: IconType;
};

export const competencies: readonly Competency[] = [
  { title: 'Building web applications from scratch', icon: LuAppWindow },
  { title: 'Designing scalable and maintainable software architectures', icon: LuLayers },
  { title: 'Identifying and resolving performance bottlenecks', icon: LuGauge },
  { title: 'Migrating legacy applications to modern technology stacks', icon: LuArrowRightLeft },
  { title: 'Refactoring complex codebases', icon: LuFileCode },
  { title: 'Setting up and maintaining CI/CD pipelines', icon: LuGitBranch },
  { title: 'Automating development workflows', icon: LuWorkflow },
  { title: 'Establishing and enforcing code quality standards', icon: LuShieldCheck },
  { title: 'Leading software development teams', icon: LuUsers },
  { title: 'Mentoring and supporting developers', icon: LuGraduationCap },
  { title: 'Conducting code reviews', icon: LuGitPullRequest },
  { title: 'Making architectural and technical decisions', icon: LuScale },
  {
    title: "Conducting technical interviews and assessing candidates' skills",
    icon: LuUserRoundSearch,
  },
];
