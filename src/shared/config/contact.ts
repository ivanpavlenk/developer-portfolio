export type ContactChannel = {
  id: 'email' | 'telegram' | 'phone' | 'linkedin' | 'github' | 'location';
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

const emailAddress = 'ivanpavlenko871@gmail.com';
const emailSubject = "Hello — let's work together";

function gmailComposeLink(address: string, subject: string) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: address,
    su: subject,
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
}

const contactChannels = [
  {
    id: 'email',
    label: 'Email',
    value: emailAddress,
    href: gmailComposeLink(emailAddress, emailSubject),
    external: true,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@Ivan_pavlenko88',
    href: 'https://t.me/Ivan_pavlenko88',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/ivanpavlenk',
    href: 'https://github.com/ivanpavlenk',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/ivan-pavlenko-bb4437209',
    href: 'https://www.linkedin.com/in/ivan-pavlenko-bb4437209',
    external: true,
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Odesa, Ukraine',
  },
] as const satisfies readonly ContactChannel[];

const channelById = new Map<ContactChannel['id'], ContactChannel>(
  contactChannels.map((channel) => [channel.id, channel]),
);

function requireChannels(ids: readonly ContactChannel['id'][]) {
  return ids.map((id) => {
    const channel = channelById.get(id);
    if (channel === undefined) {
      throw new Error(`Missing contact channel: ${id}`);
    }

    return channel;
  });
}

export function presentChannels(ids: readonly ContactChannel['id'][]) {
  return ids.flatMap((id) => {
    const channel = channelById.get(id);
    return channel === undefined ? [] : [channel];
  });
}

export const sidebarChannels = requireChannels(['email', 'github', 'telegram', 'linkedin']);

export const contactSectionIds = [
  'email',
  'telegram',
  'phone',
  'linkedin',
  'github',
  'location',
] as const satisfies readonly ContactChannel['id'][];

export const profileName = 'Ivan Pavlenko';

export const availabilityNote = 'Open to new opportunities';

export const contactSummary =
  'Open to Senior Frontend, Full Stack, and Technical Lead opportunities, as well as freelance projects and long-term collaborations.';

export const workDetails = [
  { id: 'format', label: 'Work format', value: 'Remote' },
  { id: 'contract', label: 'Contract type', value: 'Full-time / B2B / Freelance' },
  { id: 'timezone', label: 'Time zone', value: 'Europe/Kyiv' },
  { id: 'languages', label: 'Languages', value: 'English, Ukrainian, Russian' },
] as const;
