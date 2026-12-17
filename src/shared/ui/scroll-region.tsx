'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { NavigationId } from '@/shared/config';

export type ScrollRegionValue = {
  activeId: NavigationId;
};

const ScrollRegionContext = createContext<ScrollRegionValue | null>(null);

export function ScrollRegionProvider({
  value,
  children,
}: {
  value: ScrollRegionValue;
  children: ReactNode;
}) {
  return <ScrollRegionContext value={value}>{children}</ScrollRegionContext>;
}

export function useScrollRegion(): ScrollRegionValue {
  const value = useContext(ScrollRegionContext);
  if (value === null) {
    throw new Error('useScrollRegion must be used within ScrollRegionProvider');
  }

  return value;
}

type ActivationEvent = {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  altKey: boolean;
  shiftKey: boolean;
};

export function isPlainActivation(event: ActivationEvent): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function findSectionLink(
  target: EventTarget | null,
  boundary: Element,
): HTMLAnchorElement | null {
  if (!(target instanceof Element)) {
    return null;
  }

  const link = target.closest('a');
  if (!(link instanceof HTMLAnchorElement) || !boundary.contains(link)) {
    return null;
  }

  const href = link.getAttribute('href');
  if (href === null || !href.startsWith('/#')) {
    return null;
  }

  return link;
}
