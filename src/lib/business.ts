export const SITE_URL = 'https://arhandigital.com';

export const BUSINESS = {
  name: 'Arhan Digital',
  tagline: 'Automate. Create. Grow.',
  founder: 'Syed Abdul Rahman',
  role: 'Founder | Digital Marketing & AI Automation',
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

type WhatsAppTemplate = {
  demo?: string;
  general?: string;
  website?: string;
  automation?: string;
};

const WHATSAPP_MESSAGES: Record<string, WhatsAppTemplate> = {};

export const waMessage = (kind: keyof WhatsAppTemplate = 'general', extra?: string) => {
  const base =
    kind === 'demo'
      ? "Hi Syed, I visited Arhan Digital and I'm interested in your services. Can we schedule a free 5-minute demo for my business?"
      : kind === 'website'
        ? "Hi Syed, I visited Arhan Digital and I'm interested in getting a professional website for my business. Could you share more details and pricing?"
        : kind === 'automation'
          ? "Hi Syed, I'm interested in WhatsApp and Instagram automation for my business. Can you show me a free demo?"
          : "Hi Syed, I visited Arhan Digital and I'm interested in your services. Can we schedule a free 5-minute demo for my business?";
  const text = extra ? `${base} (Regarding: ${extra})` : base;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;
};

export const telLink = `tel:${BUSINESS.phoneRaw}`;
export const mailLink = `mailto:${BUSINESS.email}`;

WHATSAPP_MESSAGES.demo = waMessage('demo');

export const waLink = (message?: string) =>
  message
    ? `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`
    : waMessage('demo');
