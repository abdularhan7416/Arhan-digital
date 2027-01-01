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
    name: "Business Starter",
    ideal: "For established local businesses that want a professional online presence and a stronger flow of customer enquiries.",
    features: [
      "Professional, mobile-friendly business website up to 5 pages",
      "Website copy structure and clear enquiry or WhatsApp calls to action",
      "Google Business Profile optimisation and local SEO setup",
      "On-page SEO for up to 5 priority pages",
      "Google Analytics 4 and Search Console setup",
      "Social media profile audit and 8 branded creative posts",
      "Lead capture form connected to email or Google Sheets",
      "Launch testing, handover and basic team guidance",
    ],
  },
  {
    id: "growth-engine",
    name: "Business Growth",
    ideal: "For growing businesses that need consistent marketing, better lead generation and organised customer follow-up.",
    featured: true,
    features: [
      "Everything in Business Starter, with expanded website scope up to 8 pages",
      "Social media strategy and 12 branded posts per month for the agreed channels",
      "SEO content plan and 2 optimised website articles",
      "Google Business Profile content and local visibility improvements",
      "One lead-generation landing page and conversion tracking",
      "WhatsApp enquiry automation with approved FAQs and human handover",
      "Lead pipeline in a CRM or Google Sheets with follow-up stages",
      "Monthly performance report and review meeting",
    ],
  },
  {
    id: "integrated-growth",
    name: "Complete Business Growth",
    ideal: "For established brands, multi-location businesses and ambitious teams that want an integrated marketing and automation programme.",
    features: [
      "Everything in Business Growth, with tailored website or landing-page scope",
      "Multi-channel marketing plan across agreed social and search channels",
      "SEO strategy, technical improvements and 4 optimised articles",
      "Up to 20 branded social creatives per month across agreed channels",
      "Lead-generation campaign setup for Google or Meta",
      "Advanced WhatsApp and Instagram enquiry workflows with team routing",
      "CRM pipeline, lead-source tracking and management dashboard",
      "Customer retention and follow-up campaign planning",
      "Monthly analytics report, strategy review and optimisation roadmap",
    ],
  },
];
export const INDUSTRIES = [
  { name: 'Retail Stores, Showrooms & E-commerce', useCase: 'Connect product enquiries, order updates, customer support, repeat-purchase campaigns and store-level sales follow-up.' },
  { name: 'Gyms, Fitness Studios & Wellness Brands', useCase: 'Convert membership enquiries into trial visits, consultations, renewals and member communication.' },
  { name: 'Hotels, Resorts & Hospitality', useCase: 'Improve direct enquiries, guest communication, reservations, event leads and repeat-guest journeys.' },
  { name: 'Restaurants, Cafés & Dining Brands', useCase: 'Support local discovery, table enquiries, event requests, customer messaging and repeat visits.' },
  { name: 'Clinics, Dental Practices & Wellness Centres', useCase: 'Make service discovery, appointment requests and approved patient communication easier.' },
  { name: 'Salons, Spas & Personal Care', useCase: 'Turn social and WhatsApp enquiries into confirmed appointments, reminders and returning customers.' },
  { name: 'Real Estate & Automotive Showrooms', useCase: 'Qualify high-intent enquiries, route prospects, arrange visits or test drives and manage follow-up.' },
  { name: 'Manufacturing, Distribution & B2B', useCase: 'Capture RFQs, qualify product interest and connect commercial teams with sales workflows.' },
  { name: 'Education & Professional Services', useCase: 'Generate qualified enquiries and route consultation or admissions requests to the right team.' },
  { name: 'Technology & SaaS Companies', useCase: 'Connect demand generation, product education, sales handover and customer lifecycle workflows.' },
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Discovery & alignment', description: 'We understand business priorities, stakeholders, customers and operating constraints.' },
  { step: '02', title: 'Solution architecture', description: 'We map the recommended experience, systems, integrations and delivery approach.' },
  { step: '03', title: 'Scope & proposal', description: 'We document deliverables, dependencies, milestones, responsibilities and investment.' },
  { step: '04', title: 'Implementation', description: 'We design, build and integrate the approved solution.' },
  { step: '05', title: 'Quality assurance & launch', description: 'We test agreed scenarios, resolve defects and prepare a controlled launch.' },
  { step: '06', title: 'Handover & optimisation', description: 'We document, train and support the team under the agreed service model.' },
];

export const WHY_US = [
  {
    title: 'Direct communication with the founder',
    description: 'You have direct access to the project lead and clear communication throughout the engagement.',
  },
  {
    title: 'Custom solutions for your business',
    description: 'Solutions are scoped around your systems, teams, customers and business requirements.',
  },
  {
    title: 'Multiple digital services in one place',
    description: 'Digital platforms, business systems and growth execution coordinated through one delivery partner.',
  },
  {
    title: 'Modern AI and automation tools',
    description: 'Technology is selected for fit, security, maintainability and the practical needs of your teams.',
  },
  {
    title: 'Practical, easy-to-use systems',
    description: 'We prioritise usability, documentation, access controls and practical team handover.',
  },
  {
    title: 'Transparent project discussions',
    description: 'Written scopes, milestones, assumptions and responsibilities are agreed before implementation begins.',
  },
];

export const TOOLS = [
  'Google Ads',
  'Meta Ads',
  'Google Search Console',
  'Google Analytics 4',
  'Looker Studio',
  'WhatsApp Business',
  'Instagram',
  'Gmail & Google Workspace',
  'Google Sheets & Excel',
  'Shopify',
  'WooCommerce',
  'n8n',
  'Pabbly',
  'Make.com',
  'Zapier',
  'ManyChat',
  'Supabase',
  'WordPress',
  'Canva',
  'Notion',
];
