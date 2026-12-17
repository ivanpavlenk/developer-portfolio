import { AboutSection } from '@/features/about';
import { ContactSection } from '@/features/contact';
import { HeroSection } from '@/features/hero';
import { ProjectsSection } from '@/features/projects';
import { SkillsSection } from '@/features/skills';
import { Sidebar } from '@/widgets/sidebar';
import { PageShell } from '@/widgets/page-shell';

export default function Home() {
  return (
    <PageShell sidebar={<Sidebar />}>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </PageShell>
  );
}
