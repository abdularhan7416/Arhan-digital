export const SITE_URL = 'https://arhan-digital.vercel.app';

export const BUSINESS = {
  name: 'Arhan Digital',
  tagline: 'Digital platforms · Business systems · AI automation',
  founder: 'Syed Abdul Rahman',
  role: 'Founder | Digital Technology & Growth',
  location: 'Hyderabad, Telangana, India',
  email: 'abdularhan7416@gmail.com',
  phoneDisplay: '+91 63052 76876',
  phoneRaw: '+916305276876',
  whatsappNumber: '916305276876',
  reviewqrUrl: 'https://reviewqr-five.vercel.app/',
  reviewqrDemoUrl: 'https://reviewqr-five.vercel.app/demo',
} as const;

/**
 * Social links stay hidden until real profile URLs are supplied.
 * Replace the null values with profile URLs to show them in the footer.
 */
export const SOCIAL_LINKS: { label: string; url: string | null }[] = [
  { label: 'Instagram', url: null },
  { label: 'LinkedIn', url: null },
  { label: 'Facebook', url: null },
  { label: 'YouTube', url: null },
];

type WhatsAppKind = 'demo' | 'general' | 'website' | 'automation';

export const waMessage = (kind: WhatsAppKind = 'general', extra?: string) => {
  const base =
    kind === 'demo'
      ? "Hi Syed, I would like to discuss a digital growth, CRM and automation project for our organisation. Please share the next steps for a tailored proposal."
      : kind === 'website'
        ? "Hi Syed, I would like to discuss a website and digital experience project for our organisation. Please share the next steps for a tailored proposal."
        : kind === 'automation'
          ? "Hi Syed, I would like to discuss customer messaging and workflow automation for our organisation. Please share the next steps for a tailored proposal."
          : "Hi Syed, I would like to discuss a digital growth, CRM and automation project for our organisation. Please share the next steps for a tailored proposal.";
  const text = extra ? `${base} (Regarding: ${extra})` : base;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;
};

export const telLink = `tel:${BUSINESS.phoneRaw}`;
export const mailLink = `mailto:${BUSINESS.email}`;

export const waLink = (message?: string) =>
  message
    ? `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`
    : waMessage('demo');
