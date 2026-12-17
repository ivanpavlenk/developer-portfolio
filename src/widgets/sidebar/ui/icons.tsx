import type { SVGProps } from 'react';
import { SiGithub, SiTelegram } from 'react-icons/si';
import type { NavigationId } from '@/shared/config';

type IconProps = SVGProps<SVGSVGElement>;

function IconFrame({ className = 'size-sidebar-nav-icon', children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function MenuIcon() {
  return (
    <IconFrame className="size-6">
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </IconFrame>
  );
}

export function CloseIcon() {
  return (
    <IconFrame className="size-6">
      <path d="M6 6 18 18" />
      <path d="M18 6 6 18" />
    </IconFrame>
  );
}

function HomeIcon() {
  return (
    <IconFrame>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M7 10.5V20h10v-9.5" />
    </IconFrame>
  );
}

function AboutIcon() {
  return (
    <IconFrame>
      <circle cx="12" cy="8" r="3" />
      <path d="M5.5 19.5c1.2-3 3.4-4.5 6.5-4.5s5.3 1.5 6.5 4.5" />
    </IconFrame>
  );
}

function SkillsIcon() {
  return (
    <IconFrame>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
    </IconFrame>
  );
}

function ProjectsIcon() {
  return (
    <IconFrame>
      <path d="m12 4-8.5 4.5L12 13l8.5-4.5L12 4z" />
      <path d="m3.5 12.5 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
    </IconFrame>
  );
}

function ContactIcon() {
  return (
    <IconFrame>
      <path d="M5 6.5h14v9H8l-3 3z" />
    </IconFrame>
  );
}

export function NavigationIcon({ id }: { id: NavigationId }) {
  switch (id) {
    case 'home':
      return <HomeIcon />;
    case 'about':
      return <AboutIcon />;
    case 'skills':
      return <SkillsIcon />;
    case 'projects':
      return <ProjectsIcon />;
    case 'contact':
      return <ContactIcon />;
  }
}

export function EmailIcon() {
  return (
    <IconFrame>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </IconFrame>
  );
}

export function GitHubIcon() {
  return <SiGithub aria-hidden="true" className="size-6" />;
}

export function TelegramIcon() {
  return <SiTelegram aria-hidden="true" className="size-6" />;
}

export function LinkedInIcon() {
  return (
    <IconFrame>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="currentColor"
        stroke="none"
      >
        in
      </text>
    </IconFrame>
  );
}

export function DownloadIcon() {
  return (
    <IconFrame className="size-5">
      <path d="M12 4v10" />
      <path d="m8 10 4 4 4-4" />
      <path d="M5 19h14" />
    </IconFrame>
  );
}
