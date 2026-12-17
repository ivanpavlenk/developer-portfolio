'use client';

import { featuredTechnologies } from '@/shared/config';
import { SectionLink } from '@/shared/ui/section-link';
import { TechnologyBadge } from '@/shared/ui/technology-badge';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-accent';

export function CoreTechnologies() {
  return (
    <div className="mt-12 min-w-0">
      <p
        id="core-technologies-label"
        className="mb-3 text-content-label font-medium text-text-muted"
      >
        Core technologies
      </p>
      <ul
        aria-labelledby="core-technologies-label"
        className="flex min-w-0 flex-wrap items-center gap-2.5"
      >
        {featuredTechnologies.map((technology, index) => (
          <TechnologyBadge
            height={48}
            textSize={17}
            key={technology.name}
            index={index}
            technology={technology}
          />
        ))}
        <li>
          <SectionLink
            section="skills"
            className={`${focusRing} inline-flex h-12 items-center rounded-full border border-line bg-surface px-4 text-[17px] leading-none whitespace-nowrap text-text transition-colors duration-300 hover:border-accent hover:text-accent`}
          >
            View all technologies
          </SectionLink>
        </li>
      </ul>
    </div>
  );
}
