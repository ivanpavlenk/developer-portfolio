import Image from 'next/image';
import { sidebarChannels } from '@/shared/config';
import { DownloadIcon, EmailIcon, GitHubIcon, LinkedInIcon, TelegramIcon } from './icons';
import { MobileNav } from './mobile-nav';
import { PrimaryNav } from './primary-nav';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-accent';

const sidebarIcons = {
  email: EmailIcon,
  github: GitHubIcon,
  telegram: TelegramIcon,
  linkedin: LinkedInIcon,
} as const;

type SidebarChannel = (typeof sidebarChannels)[number];

function Profile() {
  return (
    <div className="flex flex-col items-center pt-10">
      <div className="relative h-avatar-height w-avatar overflow-hidden rounded-plate">
        <Image
          src="/images/ivan-pavlenko.jpg"
          alt=""
          fill
          priority
          sizes="210px"
          className="object-cover object-[center_18%]"
        />
      </div>
      <p className="mt-6 w-full px-5 text-center font-display text-name font-bold text-sidebar-text uppercase">
        Ivan
        <br />
        Pavlenko
      </p>
      <p className="mt-2 px-5 text-sidebar-role font-medium text-sidebar-muted uppercase">
        Full Stack Developer
      </p>
      <SocialLinks />
    </div>
  );
}

function SocialLinks() {
  return (
    <ul className="mt-6 flex gap-2.5 pb-3" aria-label="Social links">
      {sidebarChannels.map((channel) => (
        <li key={channel.id}>
          <SocialLink channel={channel} />
        </li>
      ))}
    </ul>
  );
}

type SidebarIconId = keyof typeof sidebarIcons;

function isSidebarIconId(id: SidebarChannel['id']): id is SidebarIconId {
  return id in sidebarIcons;
}

function SocialLink({ channel }: { channel: SidebarChannel }) {
  if (channel.href === undefined || !isSidebarIconId(channel.id)) {
    return null;
  }

  const Icon = sidebarIcons[channel.id];
  const accessibleName = channel.external ? `${channel.label}, opens in a new tab` : channel.label;

  return (
    <a
      href={channel.href}
      aria-label={accessibleName}
      className={`${focusRing} group relative flex size-icon-button items-center justify-center rounded-circle border border-line bg-surface text-accent transition-colors duration-300 hover:border-accent hover:text-accent-hover`}
      {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <Icon />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-full left-1/2 z-20 mt-1.5 -translate-x-1/2 rounded-md border border-line bg-canvas px-2 py-1 text-xs leading-none font-medium whitespace-nowrap text-text opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        {channel.label}
      </span>
    </a>
  );
}

function DownloadCv() {
  return (
    <div className="mt-auto px-5 pt-6 pb-8">
      <a
        href="/cv/Ivan_Pavlenko_Full_Stack.pdf"
        download="Ivan_Pavlenko_Full_Stack.pdf"
        className={`${focusRing} group flex h-cv-button w-full cursor-pointer items-center justify-center gap-3 rounded-pill border border-secondary bg-transparent px-4 text-sidebar-size font-medium whitespace-nowrap text-text no-underline transition duration-300 hover:border-accent hover:bg-accent hover:text-on-accent hover:shadow-[0_0_24px_var(--color-glow)]`}
      >
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-circle bg-accent text-on-accent transition duration-300 group-hover:bg-on-accent group-hover:text-accent"
          aria-hidden="true"
        >
          <DownloadIcon />
        </span>
        Download CV
      </a>
    </div>
  );
}

export function Sidebar() {
  return (
    <MobileNav>
      <Profile />
      <PrimaryNav />
      <DownloadCv />
    </MobileNav>
  );
}
