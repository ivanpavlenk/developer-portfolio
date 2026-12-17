import { cacheLife } from 'next/cache';
import { LuBriefcase, LuClock, LuLanguages, LuLaptop } from 'react-icons/lu';
import {
  availabilityNote,
  contactSectionIds,
  contactSummary,
  presentChannels,
  profileName,
  workDetails,
} from '@/shared/config';
import { RevealAnimation } from '../../../shared/ui/revealAnimation';
import { SectionHeading } from '@/shared/ui/section-heading';
import { sectionLeadClass } from '@/shared/ui/section-text';
import { ContactCard } from './contact-card';

const detailIcons = {
  format: LuLaptop,
  contract: LuBriefcase,
  timezone: LuClock,
  languages: LuLanguages,
} as const;

async function copyrightYear() {
  'use cache';
  cacheLife('weeks');
  return new Date().getFullYear();
}

export async function ContactSection() {
  const channels = presentChannels(contactSectionIds);
  const year = await copyrightYear();

  return (
    <section id="contact" aria-labelledby="contact-heading" className="pt-24 lg:pt-28">
      <SectionHeading id="contact-heading" title="Get In Touch." />
      <RevealAnimation>
        <p className="mt-8 flex items-center gap-2.5 text-body font-medium text-text">
          <span className="relative flex size-2.5" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70 motion-reduce:animate-none motion-reduce:opacity-0" />
            <span className="relative size-2.5 rounded-full bg-accent" />
          </span>
          {availabilityNote}
        </p>
      </RevealAnimation>
      <RevealAnimation delay={80}>
        <p className={`${sectionLeadClass} mt-4 max-w-[46rem] text-text-muted`}>{contactSummary}</p>
      </RevealAnimation>
      <RevealAnimation
        as="ul"
        stagger
        interval={100}
        className="mt-10 grid list-none grid-cols-1 gap-4 md:grid-cols-2"
      >
        {channels.map((channel) => (
          <RevealAnimation key={channel.id} as="li" className="min-w-0">
            <ContactCard channel={channel} />
          </RevealAnimation>
        ))}
      </RevealAnimation>
      <RevealAnimation
        as="ul"
        stagger
        interval={80}
        delay={120}
        className="mt-8 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {workDetails.map((detail) => {
          const Icon = detailIcons[detail.id];

          return (
            <RevealAnimation key={detail.id} as="li" className="min-w-0">
              <div className="flex items-start gap-3">
                <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <div>
                  <p className="text-content-label font-medium tracking-[0.14em] text-text-muted uppercase">
                    {detail.label}
                  </p>
                  <p className="mt-1 text-body text-text">{detail.value}</p>
                </div>
              </div>
            </RevealAnimation>
          );
        })}
      </RevealAnimation>
      <footer className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profileName}
        </p>
        <p>Built with Next.js & TypeScript</p>
      </footer>
    </section>
  );
}
