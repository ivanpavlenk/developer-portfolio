'use client';

import { navigationItems } from '@/shared/config';
import { SectionLink } from '@/shared/ui/section-link';
import { useScrollRegion } from '@/shared/ui/scroll-region';
import { NavigationIcon } from './icons';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-accent';

export function PrimaryNav() {
  const { activeId } = useScrollRegion();

  return (
    <nav aria-label="Primary" className="mt-8">
      <ul className="border-b border-line">
        {navigationItems.map((item) => {
          const current = item.id === activeId;

          return (
            <li key={item.id} className="border-t border-line">
              <SectionLink
                section={item.id}
                current={current}
                className={`${focusRing} flex items-center gap-2.5 border-l-2 border-transparent px-5 py-2.5 text-sidebar-size font-medium text-sidebar-muted uppercase transition-colors duration-300 hover:text-accent aria-[current=true]:border-accent aria-[current=true]:text-accent aria-[current=true]:hover:text-accent`}
              >
                <NavigationIcon id={item.id} />
                {item.label}
              </SectionLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
