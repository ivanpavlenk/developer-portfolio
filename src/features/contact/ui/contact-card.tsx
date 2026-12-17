import type { IconType } from 'react-icons';
import { FaLinkedinIn } from 'react-icons/fa';
import { LuArrowUpRight, LuMail, LuMapPin, LuPhone } from 'react-icons/lu';
import { SiGithub, SiTelegram } from 'react-icons/si';
import type { ContactChannel } from '@/shared/config';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-accent';

const channelIcons = {
  email: LuMail,
  telegram: SiTelegram,
  phone: LuPhone,
  linkedin: FaLinkedinIn,
  github: SiGithub,
  location: LuMapPin,
} as const satisfies Record<ContactChannel['id'], IconType>;

type ContactCardProps = {
  channel: ContactChannel;
};

export function ContactCard({ channel }: ContactCardProps) {
  const Icon = channelIcons[channel.id];
  const className = `${focusRing} group flex h-full items-center gap-4 rounded-plate border border-line bg-surface p-5 transition duration-300 hover:border-accent hover:shadow-[0_0_24px_var(--color-glow)]`;
  const body = (
    <>
      <span
        className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-elevated text-accent"
        aria-hidden="true"
      >
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-content-label font-medium tracking-[0.14em] text-text-muted uppercase">
          {channel.label}
        </span>
        <span className="mt-1 block truncate text-body font-medium text-text">{channel.value}</span>
      </span>
      {channel.href !== undefined && channel.id !== 'email' ? (
        <LuArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-text-muted transition duration-300 group-hover:text-accent"
        />
      ) : null}
    </>
  );

  if (channel.href === undefined) {
    return <div className={className}>{body}</div>;
  }

  return (
    <a
      href={channel.href}
      className={className}
      {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {body}
    </a>
  );
}
