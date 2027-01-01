export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: "What does an Arhan Digital engagement include?",
    answer: "We combine strategy and implementation across websites, CRM dashboards, AI and business automation, SEO, performance marketing, email and WhatsApp journeys, and creative production. The exact deliverables, owners and milestones are written into the project proposal.",
  },
  {
    question: "How is project investment determined?",
    answer: "Investment is based on business objectives, delivery scope, systems and integrations, stakeholder requirements, timeline and support. After discovery, we provide a written proposal with deliverables, milestones, assumptions and fees.",
  },
  {
    question: "Do you offer ongoing support and optimisation?",
    answer: "Yes. Ongoing support, SEO, content operations, campaign management and optimisation can be scoped as a separate service agreement with defined responsibilities and reporting."
  },
  {
    question: "Can you build a custom CRM and management dashboard?",
    answer: "Yes. We can map your lead stages, team ownership, follow-ups, data fields and reporting requirements, then scope a private CRM or dashboard. Google Sheets or Excel can be connected where appropriate, with a clearly defined source of truth.",
  },
  {
    question: "Will our customer data be saved in Google Sheets?",
    answer: "Where it fits the project, we can connect forms and workflows to Google Sheets and/or a database-backed CRM. Before launch, we agree which system stores each record, who can access it, how it is retained and how your team receives the data.",
  },
  {
    question: "Can you connect WhatsApp, Gmail and Instagram to our CRM?",
    answer: "We can connect supported account and platform workflows where the required permissions, API access and provider capabilities are available. We verify these requirements before promising a specific integration.",
  },
  {
    question: "Do you provide on-page and off-page SEO?",
    answer: "Yes. SEO scope can include technical fixes, keyword mapping, on-page optimisation, content planning, internal linking, structured data and ethical off-page outreach or digital PR. We do not guarantee ranking positions or fixed backlink counts.",
  },
  {
    question: "Do you create AI videos and social media designs?",
    answer: "Yes. We produce AI-assisted video concepts, scripts, voiceovers, subtitles and channel-ready edits, alongside Canva-based brand creatives, campaign graphics and agreed content calendars. Quantities and revisions are defined in the proposal.",
  },
  {
    question: "Is advertising spend included in the package price?",
    answer: "No. Google and Meta media spend is paid directly by you to the relevant platform. Ad budgets, third-party tools, messaging fees, hosting and API subscriptions are separated from our professional fees.",
  },
  {
    question: "Who owns our website, CRM and data?",
    answer: "Ownership, account access, permissions, hosting, data export and handover are documented in the proposal. We aim to build on client-owned accounts wherever practical and do not ask clients to share passwords in messages.",
  },
  {
    question: "Can you work with our existing internal team?",
    answer: "Yes. We can work with your marketing, sales, operations or IT contacts, define approval owners and provide documentation and walkthroughs so the delivered system fits your operating process.",
  },
  {
    question: "Do you work outside Hyderabad?",
    answer: "Yes. Arhan Digital is based in Hyderabad and can work remotely with organisations across India and other markets, subject to project requirements, platform access and agreed working hours.",
  },
];

export const SERVICE_FAQS: Record<string, Faq[]> = {};
