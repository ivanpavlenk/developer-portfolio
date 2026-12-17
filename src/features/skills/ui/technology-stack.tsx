'use client';

import { technologyCategories } from '@/shared/config';
import { TechnologyBadge } from '@/shared/ui/technology-badge';

export function TechnologyStack() {
  return (
    <div className="mt-10 flex min-w-0 flex-col gap-8">
      {technologyCategories.map((category) => (
        <section key={category.id} aria-labelledby={`skills-${category.id}`}>
          <h3 id={`skills-${category.id}`} className="mb-3 text-sm font-medium text-text-muted">
            {category.title}
          </h3>
          <ul className="flex min-w-0 flex-wrap gap-2.5">
            {category.technologies.map((technology, index) => (
              <TechnologyBadge key={technology.name} index={index} technology={technology} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
