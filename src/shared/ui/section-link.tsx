import type { ReactNode } from 'react';
import { navigationItems, type NavigationId } from '@/shared/config';

type SectionLinkProps = {
  children: ReactNode;
  className?: string;
  current?: boolean;
  section: NavigationId;
};

export function SectionLink({ children, className, current = false, section }: SectionLinkProps) {
  const href = navigationItems.find((item) => item.id === section)?.href;

  return (
    <a href={href} aria-current={current ? 'true' : undefined} className={className}>
      {children}
    </a>
  );
}
