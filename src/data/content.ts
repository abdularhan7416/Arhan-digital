export interface Package {
  id: string;
  name: string;
  ideal: string;
  features: string[];
  featured?: boolean;
}

export const PACKAGES: Package[] = [
  {
    id: "growth-foundation",
    name: "Growth Foundation",
    ideal: "For established teams that need a polished digital foundation and their first connected workflows.",
    features: [
      "Discovery, growth goals and technical roadmap",
      "Up to 5 responsive website pages or equivalent landing-page scope",
      "Lead capture with Google Sheets data workflow",
      "One agreed WhatsApp, Gmail or Instagram automation",
      "Baseline technical and on-page SEO for agreed pages",
      "8 branded Canva creative templates",
      "Analytics and Search Console setup",
      "Launch QA, documentation and team handover",
    ],
  },
  {
    id: "growth-engine",
    name: "Growth Engine",
    ideal: "For scaling businesses connecting marketing, sales follow-up and management visibility.",
    featured: true,
    features: [
      "Everything in Growth Foundation, expanded to agreed scope",
      "Up to 12 responsive website pages or equivalent digital experience",
      "Custom CRM pipeline with a private owner dashboard",
      "Google Sheets and database integration plan",
      "Up to 3 connected workflows across WhatsApp, Gmail, Instagram and forms",
      "Technical and on-page SEO plus an off-page authority roadmap",
      "12 branded creative assets and 2 short AI video assets",
      "One paid-campaign setup with conversion tracking checks",
      "Reporting dashboard, staff walkthrough and handover",
    ],
  },
  {
    id: "enterprise-transformation",
    name: "Enterprise Transformation",
    ideal: "For multi-team, multi-location or multi-service organisations that need a joined-up digital operating layer.",
    features: [
      "Business, customer-journey and systems architecture workshops",
      "Custom website or multi-section digital experience up to agreed scope",
      "Custom CRM with role-based dashboards and team workflows",
      "Google Sheets, database and approved platform integrations",
      "Up to 6 automation workflows across sales, support and operations",
      "Technical, on-page and off-page SEO programme design",
      "20 branded creative assets and 4 short AI video assets",
      "Google and Meta campaign setup with measurement framework",
      "Management reporting, documentation and team training",
      "Structured rollout with milestone reviews and handover",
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
