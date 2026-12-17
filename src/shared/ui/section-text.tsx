import type { ReactNode } from 'react';

// Shared lead size. Detail rows use the same floor.
export const sectionLeadClass = 'text-[clamp(1.125rem,1.5vw,1.5rem)] leading-[1.7]';

const textClass = `${sectionLeadClass} text-text-muted`;

const widthClass = {
  default: 'mt-8 max-w-[40rem]',
  wide: 'mt-8 max-w-[46rem]',
  hero: 'mt-5 max-w-[34rem]',
} as const;

type SectionTextProps = {
  children: ReactNode;
  emphasis?: string;
  width?: keyof typeof widthClass;
};

export function SectionText({ children, emphasis, width = 'default' }: SectionTextProps) {
  return (
    <p className={`${textClass} ${widthClass[width]}`}>
      {emphasis ? (
        <>
          <span className="font-medium text-accent">{emphasis}</span>{' '}
        </>
      ) : null}
      {children}
    </p>
  );
}
