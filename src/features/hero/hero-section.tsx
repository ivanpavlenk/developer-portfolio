import { SectionLink } from '@/shared/ui/section-link';
import { SectionText } from '@/shared/ui/section-text';
import { CoreTechnologies } from './ui/core-technologies';
import { DeveloperCodeEditor } from './ui/developer-code-editor';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-accent';

const pillClass = `${focusRing} inline-flex h-[60px] items-center justify-center rounded-pill px-8 text-[1.15rem] font-medium whitespace-nowrap no-underline transition-colors duration-300`;

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="flex min-h-dvh flex-col pt-20 pb-10 md:pt-10 md:pb-12"
    >
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-10">
        <div className="min-w-0">
          <h1
            id="home-heading"
            className="text-content-title font-bold tracking-tight text-text uppercase"
          >
            Hello.
          </h1>
          <p className="mt-6 text-[1.35rem] font-medium text-text-secondary">
            I am a Full Stack Developer
          </p>
          <SectionText width="hero">
            I build modern web and mobile applications using React, React Native, TypeScript,
            Next.js, and Node.js, with a strong focus on software architecture, performance, and
            long-term maintainability.
          </SectionText>
          <div className="mt-8 flex flex-wrap gap-4">
            <SectionLink
              section="projects"
              className={`${pillClass} bg-accent text-on-accent hover:bg-accent-hover`}
            >
              View Work
            </SectionLink>
            <SectionLink
              section="contact"
              className={`${pillClass} border border-secondary bg-transparent text-text hover:border-accent hover:text-accent`}
            >
              Contact Me
            </SectionLink>
          </div>
        </div>
        <DeveloperCodeEditor />
      </div>
      <CoreTechnologies />
    </section>
  );
}
