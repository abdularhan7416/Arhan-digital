export interface Package {
  id: string;
  name: string;
  ideal: string;
  features: string[];
  featured?: boolean;
}

export const PACKAGES: Package[] = [
  {
    id: 'digital-starter',
    name: 'Digital Starter',
    ideal: 'Ideal for small and local businesses getting online.',
    features: [
      'Business website',
      'Mobile-responsive design',
      'Basic SEO setup',
      'WhatsApp button',
      'Contact form',
      'Google Maps integration',
    ],
  },
  {
    id: 'business-growth',
    name: 'Business Growth',
    ideal: 'For businesses ready to capture and manage more enquiries.',
    featured: true,
    features: [
      'Business website',
      'WhatsApp automation',
      'Instagram automation',
      'Lead collection',
      'Google Sheets integration',
      'On-page SEO',
      'Social media creatives',
    ],
  },
  {
    id: 'complete-automation',
    name: 'Complete Automation',
    ideal: 'For businesses that want the full system working together.',
    features: [
      'Custom website',
      'WhatsApp and Instagram workflows',
      'Gmail automation',
      'CRM integration',
      'Advanced lead management',
      'AI promotional videos',
      'SEO content strategy',
      'Customer feedback system',
      'Custom dashboards',
    ],
  },
];

export const INDUSTRIES = [
  {
    name: 'Restaurants & Cafés',
    useCase: 'Automate menu sharing, table enquiries, customer feedback and frequently asked questions.',
  },
  {
    name: 'Hotels & Resorts',
    useCase: 'Simplify room enquiries, location sharing, booking requests and guest communication.',
  },
  {
    name: 'Hospitals & Clinics',
    useCase: 'Organize appointment requests, service information and opening hours. No sensitive medical information is collected.',
  },
  {
    name: 'Salons & Beauty Studios',
    useCase: 'Share service lists and prices, and collect appointment enquiries automatically.',
  },
  {
    name: 'Gyms & Fitness Centers',
    useCase: 'Handle membership plan enquiries, free trial requests and location questions automatically.',
  },
  {
    name: 'Real Estate Agencies',
    useCase: 'Share property details and brochures, and schedule site visits without manual back-and-forth.',
  },
  {
    name: 'Educational Institutions',
    useCase: 'Answer admission enquiries, share course information and collect student enquiries in one place.',
  },
  {
    name: 'E-commerce Businesses',
    useCase: 'Send order updates, answer product questions and recover abandoned enquiries automatically.',
  },
  {
    name: 'Travel Agencies',
    useCase: 'Share packages and itineraries, and organize booking enquiries automatically.',
  },
  {
    name: 'Law Firms',
    useCase: 'Present practice areas professionally and organize consultation requests.',
  },
  {
    name: 'Local Businesses',
    useCase: 'Get found on Google, look professional online and never miss a WhatsApp enquiry.',
  },
  {
    name: 'Startups',
    useCase: 'Launch fast with a landing page, automation and feedback systems without hiring a full team.',
  },
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Free Consultation', description: 'We understand your business, customers and challenges.' },
  { step: '02', title: 'Personalized Demonstration', description: 'We show you a solution tailored to your business.' },
  { step: '03', title: 'Strategy and Planning', description: 'We define the required features, timeline and cost.' },
  { step: '04', title: 'Design and Development', description: 'We build your website, automation or marketing assets.' },
  { step: '05', title: 'Testing and Launch', description: 'We test the solution and prepare it for use.' },
  { step: '06', title: 'Support and Improvement', description: 'We provide agreed support and ongoing improvements.' },
];

export const WHY_US = [
  {
    title: 'Direct communication with the founder',
    description: 'You talk to Syed — the person actually building your solution — not a salesperson or account manager.',
  },
  {
    title: 'Custom solutions for your business',
    description: 'No cookie-cutter templates. Every website and workflow is built around your business, customers and goals.',
  },
  {
    title: 'Multiple digital services in one place',
    description: 'Website, automation, SEO, marketing and video — one point of contact for your whole online presence.',
  },
  {
    title: 'Modern AI and automation tools',
    description: 'We work with current AI and automation platforms so your business benefits from the latest technology.',
  },
  {
    title: 'Practical, easy-to-use systems',
    description: 'Everything we build is made to be understood and used by business owners — not just by tech people.',
  },
  {
    title: 'Transparent project discussions',
    description: 'Clear scopes, clear timelines, clear costs. You know what you are getting before work begins.',
  },
];

export const TOOLS = [
  'WhatsApp',
  'Instagram',
  'Gmail',
  'Google Sheets',
  'n8n',
  'Pabbly',
  'Make.com',
  'Zapier',
  'ManyChat',
  'Supabase',
  'Vercel',
  'WordPress',
  'Canva',
  'Notion',
];
