import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getProject, ProjectDetails, projects } from '@/features/projects';
import { Sidebar } from '@/widgets/sidebar';
import { PageShell } from '@/widgets/page-shell';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (project === undefined) {
    notFound();
  }

  return {
    title: `${project.title} | Developer portfolio`,
    description: project.summary,
  };
}

async function ProjectRoute({ params }: Pick<PageProps<'/projects/[slug]'>, 'params'>) {
  const { slug } = await params;
  const project = getProject(slug);

  if (project === undefined) {
    notFound();
  }

  return <ProjectDetails project={project} />;
}

export default function ProjectPage(props: PageProps<'/projects/[slug]'>) {
  return (
    <PageShell sidebar={<Sidebar />}>
      <Suspense fallback={<p className="pt-16 text-body text-text-muted">Loading project…</p>}>
        <ProjectRoute params={props.params} />
      </Suspense>
    </PageShell>
  );
}
