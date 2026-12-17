import type { ReactNode } from 'react';
import { sectionLeadClass } from '@/shared/ui/section-text';

type SectionDetailProps = {
  children: ReactNode;
  label: string;
};

export function SectionDetail({ children, label }: SectionDetailProps) {
  return (
    <div
      className={`${sectionLeadClass} grid grid-cols-[max-content_minmax(0,1fr)] items-baseline gap-x-4 py-3`}
    >
      <dt className="text-text-muted">{label}</dt>
      <dd className="grid grid-cols-[1.25rem_minmax(0,1fr)] text-text">
        <span className="text-text-muted" aria-hidden="true">
          :
        </span>
        {children}
      </dd>
    </div>
  );
}
