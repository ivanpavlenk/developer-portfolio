'use client';

import { TechnologyBadge } from '@/shared/ui/technology-badge';
import { technologiesFor } from '../config/projects';

type ProjectStackProps = {
  names: readonly string[];
  height?: number;
  textSize?: number;
};

export function ProjectStack({ names, height, textSize }: ProjectStackProps) {
  const stack = technologiesFor(names);

  return (
    <ul className="flex list-none flex-wrap gap-2">
      {stack.map((technology, index) => (
        <TechnologyBadge
          key={technology.name}
          technology={technology}
          index={index}
          height={height}
          textSize={textSize}
        />
      ))}
    </ul>
  );
}
