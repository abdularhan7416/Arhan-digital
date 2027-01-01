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
    name: "Digital Foundation Programme",
    ideal: "For established organisations aligning their corporate digital presence, customer journeys and measurement foundations.",
    features: [
      "Discovery, growth goals and technical roadmap",
      "Corporate website or priority digital-experience scope",
      "Structured enquiry capture and CRM or data-flow planning",
      "Priority customer-communication or workflow integration",
      "Technical SEO, analytics and conversion measurement foundations",
      "Brand-aligned creative direction for agreed launch requirements",
      "Analytics, Search Console and measurement configuration",
      "Quality assurance, documentation and stakeholder handover",
    ],
  },
  {
    id: "growth-engine",
    name: "Connected Growth Programme",
    ideal: "For organisations connecting acquisition, sales operations, customer communication and management visibility.",
    featured: true,
    features: [
      "Everything in Digital Foundation, expanded to agreed scope",
      "Expanded corporate website or multi-section digital experience",
      "Custom CRM pipeline with a private owner dashboard",
      "Google Sheets and database integration plan",
      "Connected workflows across approved communication and business platforms",
      "Technical and on-page SEO plus an off-page authority roadmap",
      "Campaign creative and AI-assisted video production to an agreed content plan",
      "Paid-campaign architecture and conversion measurement setup",
      "Management reporting, stakeholder walkthrough and documented handover",
    ],
  },
  {
    id: "enterprise-transformation",
    name: "Enterprise Transformation",
    ideal: "For multi-division, multi-location or complex organisations implementing a connected digital operating layer.",
    features: [
      "Business, customer-journey and systems architecture workshops",
      "Custom website or multi-section digital experience up to agreed scope",
      "Custom CRM with role-based dashboards and team workflows",
      "Google Sheets, database and approved platform integrations",
      "Cross-functional automation across agreed sales, service and operational workflows",
      "Technical, on-page and off-page SEO programme design",
      "Coordinated brand and campaign production to an agreed programme",
      "Multi-channel campaign planning and measurement framework",
      "Management reporting, documentation and team training",
      "Structured rollout with milestone reviews and handover",
    ],
  },
];
export const INDUSTRIES = [
  {
    name: 'Real Estate Developers & Property Groups',
    useCase: 'Coordinate project discovery, buyer enquiries, sales teams and site-visit workflows across developments.',
  },
  {
    name: 'Hospitality Groups & Resorts',
    useCase: 'Connect property discovery, group enquiries, guest communications and central reporting across locations.',
  },
  {
    name: 'Manufacturing & Distribution',
    useCase: 'Capture structured RFQs, route product enquiries and connect commercial teams with operational data.',
  },
  {
    name: 'Healthcare Networks',
    useCase: 'Coordinate service enquiries and information across facilities using approved systems and privacy-aware workflows.',
  },
  {
    name: 'Education Groups',
    useCase: 'Connect programme discovery, admissions enquiries, campus routing and management reporting.',
  },
  {
    name: 'Retail & E-commerce Groups',
    useCase: 'Coordinate campaigns, customer support, commerce journeys and multi-location reporting.',
  },
  {
    name: 'Professional & Financial Services',
    useCase: 'Present specialist capabilities and route consultation requests to the appropriate teams.',
  },
  {
    name: 'Technology & SaaS Companies',
    useCase: 'Connect demand generation, product education, sales handover and customer lifecycle workflows.',
  },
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
