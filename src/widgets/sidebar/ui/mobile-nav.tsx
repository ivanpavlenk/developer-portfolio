'use client';

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { findSectionLink, isPlainActivation } from '@/shared/ui/scroll-region';
import { CloseIcon, MenuIcon } from './icons';

const PANEL_ID = 'site-sidebar';
// Matches Tailwind's `md` breakpoint so the drawer and the fixed sidebar stay in sync.
const DESKTOP_NAV_QUERY = '(min-width: 48rem)';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-accent';

type MobileNavProps = {
  children: ReactNode;
};

export function MobileNav({ children }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const [isDrawer, setIsDrawer] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_NAV_QUERY);

    const syncDrawer = () => {
      const desktop = media.matches;
      setIsDrawer(!desktop);
      if (desktop) {
        setOpen(false);
      }
    };

    syncDrawer();
    media.addEventListener('change', syncDrawer);

    return () => {
      media.removeEventListener('change', syncDrawer);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    panelRef.current?.focus({ preventScroll: true });

    const { body, documentElement } = document;
    const previousBodyOverflow = body.style.overflow;
    const previousDocumentOverflow = documentElement.style.overflow;
    body.style.overflow = 'hidden';
    documentElement.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }

      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus({ preventScroll: true });
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      body.style.overflow = previousBodyOverflow;
      documentElement.style.overflow = previousDocumentOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handlePanelClick = (event: MouseEvent<HTMLElement>) => {
    if (!isDrawer || !open || !isPlainActivation(event)) {
      return;
    }

    if (findSectionLink(event.target, event.currentTarget) === null) {
      return;
    }

    setOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  };

  const toggleMenu = () => {
    if (open) {
      setOpen(false);
      buttonRef.current?.focus({ preventScroll: true });
      return;
    }

    setOpen(true);
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`${focusRing} fixed top-5 right-5 z-50 flex size-menu-button items-center justify-center rounded-circle border border-line bg-menu text-text transition-colors duration-300 hover:border-accent hover:text-accent md:hidden`}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={toggleMenu}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
      </button>
      <aside
        id={PANEL_ID}
        ref={panelRef}
        tabIndex={-1}
        inert={isDrawer && !open}
        aria-label="Sidebar"
        data-state={open ? 'open' : 'closed'}
        onClick={handlePanelClick}
        className={[
          'fixed inset-y-0 left-0 z-40 flex w-full flex-col overflow-auto overscroll-contain bg-sidebar text-sidebar-text md:w-sidebar',
          'transition-[translate,opacity] duration-200 ease-out motion-reduce:transition-none',
          'max-md:-translate-x-full max-md:opacity-0 max-md:pointer-events-none',
          'max-md:data-[state=open]:translate-x-0 max-md:data-[state=open]:opacity-100',
          'max-md:data-[state=open]:pointer-events-auto',
          'md:left-sidebar-offset',
        ].join(' ')}
      >
        {children}
      </aside>
    </>
  );
}
