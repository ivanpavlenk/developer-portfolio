'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { navigationItems, type NavigationId } from '@/shared/config';
import { ScrollRegionProvider } from '@/shared/ui/scroll-region';
import { AmbientBackground } from './ambient-background';

type PageShellProps = {
  children: ReactNode;
  sidebar: ReactNode;
};

type ObservedSection = {
  id: NavigationId;
  element: HTMLElement;
};

function observedSections(root: HTMLElement): ObservedSection[] {
  const byId = new Map<string, HTMLElement>();
  const pending: Element[] = [root];

  while (pending.length > 0) {
    const current = pending.pop();
    if (current === undefined) {
      continue;
    }

    if (current instanceof HTMLElement && current.id.length > 0) {
      byId.set(current.id, current);
    }

    for (const child of current.children) {
      pending.push(child);
    }
  }

  return navigationItems.flatMap((item) => {
    const element = byId.get(item.id);
    return element === undefined ? [] : [{ id: item.id, element }];
  });
}

function readActiveSection(sections: ObservedSection[]): NavigationId {
  const marker = window.innerHeight * 0.32;
  let activeId: NavigationId = 'home';

  for (const { id, element } of sections) {
    if (element.getBoundingClientRect().top <= marker) {
      activeId = id;
    }
  }

  return activeId;
}

export function PageShell({ children, sidebar }: PageShellProps) {
  const pathname = usePathname();
  const contentRef = useRef<HTMLDivElement>(null);
  const onProjectPage = pathname.startsWith('/projects/');
  const [spyId, setSpyId] = useState<NavigationId>('home');
  const activeId = onProjectPage ? 'projects' : spyId;

  useEffect(() => {
    const root = contentRef.current;
    if (onProjectPage || root === null) {
      return;
    }

    const sections = observedSections(root);
    const syncActiveSection = () => {
      const next = readActiveSection(sections);
      setSpyId((current) => (current === next ? current : next));
    };

    const observer = new IntersectionObserver(syncActiveSection, {
      threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
    });

    sections.forEach(({ element }) => {
      observer.observe(element);
    });
    syncActiveSection();

    return () => {
      observer.disconnect();
    };
  }, [onProjectPage]);

  return (
    <ScrollRegionProvider value={{ activeId }}>
      <AmbientBackground />
      {sidebar}
      <main className="relative z-10 min-h-dvh bg-panel md:ml-content-offset md:h-dvh md:w-(--size-main) md:overflow-y-auto">
        <div ref={contentRef} className="px-5 pb-16 sm:px-8 md:px-12 md:pb-20 lg:px-20">
          {children}
        </div>
      </main>
    </ScrollRegionProvider>
  );
}
