import { LuArrowLeft } from 'react-icons/lu';
import { SectionLink } from '@/shared/ui/section-link';
import type { Project } from '../model/project.types';
import { ProjectGallery } from './project-gallery';
import { ProjectStack } from './project-stack';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-accent';

const sectionTitleClass =
  'border-b border-secondary/45 pb-3 text-2xl leading-none font-bold tracking-tight text-text';

type ProjectDetailsProps = {
  project: Project;
};

function projectFacts(project: Project) {
  return [
    project.type,
    project.company,
    project.client ? `Client: ${project.client}` : undefined,
    project.focus,
  ].filter((fact) => fact !== undefined);
}

function ProjectHeading({ project }: ProjectDetailsProps) {
  const facts = projectFacts(project);

  return (
    <>
      <div className="mt-8">
        {project.category ? (
          <p className="text-sm font-medium text-secondary">{project.category}</p>
        ) : null}
        <p className={`${project.category ? 'mt-1' : ''} text-sm font-medium text-text-secondary`}>
          {project.role}
        </p>
      </div>
      <h1 className="mt-3 max-w-[46rem] text-content-title leading-none font-bold tracking-tight text-text">
        {project.title}
      </h1>
      {facts.length > 0 ? (
        <p className="mt-4 text-body text-text-muted">{facts.join(' · ')}</p>
      ) : null}
    </>
  );
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  const overview = project.overview ?? [project.summary];

  return (
    <article className="pt-16 lg:pt-20">
      <SectionLink
        section="projects"
        className={`${focusRing} inline-flex items-center gap-2 text-body font-medium text-text-muted transition-colors duration-300 hover:text-accent`}
      >
        <LuArrowLeft aria-hidden="true" className="size-4" />
        Back to Selected projects
      </SectionLink>
      <ProjectHeading project={project} />

      <section className="mt-12" aria-labelledby="project-overview">
        <h2 id="project-overview" className={sectionTitleClass}>
          Project Overview
        </h2>
        <div className="mt-4 max-w-[46rem] space-y-4 text-[clamp(1.125rem,1.5vw,1.5rem)] leading-[1.7] text-text-muted">
          {overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {project.features ? (
        <section className="mt-12" aria-labelledby="project-features">
          <h2 id="project-features" className={sectionTitleClass}>
            Key Features
          </h2>
          <ul className="mt-4 max-w-[46rem] list-disc space-y-2 pl-5 text-body leading-relaxed text-text">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-12">
        <ProjectGallery images={project.gallery} />
      </div>

      {project.responsibilities ? (
        <section className="mt-12" aria-labelledby="project-responsibilities">
          <h2 id="project-responsibilities" className={sectionTitleClass}>
            Key Responsibilities
          </h2>
          <ul className="mt-4 max-w-[46rem] list-disc space-y-2 pl-5 text-body leading-relaxed text-text">
            {project.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {project.challenges ? (
        <section className="mt-12" aria-labelledby="project-challenges">
          <h2 id="project-challenges" className={sectionTitleClass}>
            {project.challengesTitle ?? 'Technical Challenges'}
          </h2>
          <div className="mt-4 max-w-[52rem] overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-body">
              <thead>
                <tr className="border-b border-line text-text-muted">
                  <th scope="col" className="py-3 pr-6 font-medium">
                    Challenge
                  </th>
                  <th scope="col" className="py-3 font-medium">
                    Solution
                  </th>
                </tr>
              </thead>
              <tbody>
                {project.challenges.map((item) => (
                  <tr key={item.challenge} className="border-b border-line">
                    <th scope="row" className="py-3 pr-6 align-top font-medium text-text">
                      {item.challenge}
                    </th>
                    <td className="py-3 align-top text-text-muted">{item.solution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {project.architecture ? (
        <section className="mt-12" aria-labelledby="project-architecture">
          <h2 id="project-architecture" className={sectionTitleClass}>
            {project.architectureTitle ?? 'Architecture'}
          </h2>
          <p className="mt-4 max-w-[46rem] text-body leading-relaxed text-text">
            {project.architecture}
          </p>
        </section>
      ) : null}

      {project.stack && project.stack.length > 0 ? (
        <section className="mt-12" aria-labelledby="project-stack">
          <h2 id="project-stack" className={sectionTitleClass}>
            Technology Stack
          </h2>
          <div className="mt-4">
            <ProjectStack names={project.stack} />
          </div>
        </section>
      ) : null}

      {project.achievements ? (
        <section className="mt-12" aria-labelledby="project-achievements">
          <h2 id="project-achievements" className={sectionTitleClass}>
            Key Achievements
          </h2>
          <ul className="mt-4 max-w-[46rem] list-disc space-y-2 pl-5 text-body leading-relaxed text-text">
            {project.achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
