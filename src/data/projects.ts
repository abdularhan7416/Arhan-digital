export interface Project {
  slug: string;
  name: string;
  category: string;
  industry: string;
  description: string;
  features: string[];
  url: string;
  accent: string;
  kind: 'Demonstration' | 'Own product';
}

export const PROJECTS: Project[] = [
  {
    slug: 'reviewqr',
    name: 'ReviewQR',
    category: 'SaaS Products',
    industry: 'SaaS Product / Customer Feedback',
    description:
      'A QR-based customer feedback platform with business dashboards and analytics. Built and maintained by Arhan Digital as our own product.',
    features: ['Unique business QR codes', 'Feedback dashboard', 'Star ratings & comments', 'Feedback analytics'],
    url: 'https://reviewqr-five.vercel.app/',
    accent: 'from-brand-500 to-violet-500',
    kind: 'Own product',
  },
  {
    slug: '82-the-gym',
    name: '82 THE GYM',
    category: 'Websites',
    industry: 'Fitness Website',
    description:
      'A fitness-industry website demonstration with membership information and enquiry pathways.',
    features: ['Responsive design', 'Membership sections', 'WhatsApp enquiry button', 'Contact form'],
    url: 'https://82-the-gym.vercel.app/',
    accent: 'from-orange-500 to-red-500',
    kind: 'Demonstration',
  },
  {
    slug: 'pandai',
    name: 'Pandai – Pan Asian Bistro',
    category: 'Websites',
    industry: 'Restaurant Website',
    description:
      'A restaurant-industry website demonstration with menu presentation and table enquiry options.',
    features: ['Menu display', 'Table enquiry flow', 'WhatsApp integration', 'Responsive design'],
    url: 'https://pandai-pan-asian-bistro.vercel.app/',
    accent: 'from-emerald-500 to-teal-500',
    kind: 'Demonstration',
  },
  {
    slug: 'hotel-temple-tree',
    name: 'Hotel Temple Tree',
    category: 'Websites',
    industry: 'Hospitality Website',
    description:
      'A hospitality digital-experience demonstration showing how property information, room presentation and guest enquiry pathways can be brought into a clear, responsive website.',
    features: ['Property and room presentation', 'Guest enquiry pathway', 'Visual content structure', 'Responsive experience'],
    url: 'https://hotel-temple-tree.vercel.app/',
    accent: 'from-amber-500 to-orange-500',
    kind: 'Demonstration',
  },
  {
    slug: 'anand-yoga',
    name: 'Anand Yoga',
    category: 'Websites',
    industry: 'Yoga and Wellness Website',
    description:
      'A wellness-industry website demonstration with class information and enquiry options.',
    features: ['Class schedules', 'Enquiry form', 'WhatsApp button', 'Calm visual design'],
    url: 'https://anand-yoga.vercel.app/',
    accent: 'from-teal-400 to-emerald-500',
    kind: 'Demonstration',
  },
  {
    slug: 'yoga-teacher-naveen',
    name: 'Yoga Teacher Naveen',
    category: 'Websites',
    industry: 'Personal Branding Website',
    description:
      'A professional-services-style personal website demonstration highlighting expertise, service information and contact options.',
    features: ['Personal brand pages', 'Class information', 'Contact options', 'Fast responsive build'],
    url: 'https://yoga-teacher-naveen.vercel.app/',
    accent: 'from-sky-500 to-brand-500',
    kind: 'Demonstration',
  },
  {
    slug: 'dames-dudes',
    name: 'Dames & Dudes Salon',
    category: 'Websites',
    industry: 'Beauty and Salon Website',
    description:
      'A service-business website demonstration with service listings and appointment enquiry options.',
    features: ['Service listings', 'Appointment enquiries', 'Gallery', 'Mobile-first design'],
    url: 'https://dames-dudes.vercel.app/',
    accent: 'from-pink-500 to-rose-500',
    kind: 'Demonstration',
  },
  {
    slug: 'the-balcony-suites',
    name: 'The Balcony Suites',
    category: 'Websites',
    industry: 'Hotel Website',
    description:
      'A multi-suite hospitality website demonstration focused on accommodation presentation, location information and a clear guest enquiry journey.',
    features: ['Suite and accommodation presentation', 'Guest enquiry journey', 'Location and property information', 'Responsive design'],
    url: 'https://the-balcony-suites-gachibol1.vercel.app/',
    accent: 'from-indigo-400 to-brand-500',
    kind: 'Demonstration',
  },
  {
    slug: 'advocate-sofia-sameer',
    name: 'Advocate Sofia Sameer',
    category: 'Websites',
    industry: 'Legal Services Website',
    description:
      'A professional legal services website presenting practice areas and consultation enquiry options.',
    features: ['Practice area pages', 'Consultation enquiries', 'Professional layout', 'Contact options'],
    url: 'https://adv-sofia-sameer.vercel.app/',
    accent: 'from-slate-500 to-slate-700',
    kind: 'Demonstration',
  },
  {
    slug: 'mazuri-cafe',
    name: 'Mazuri Cafe',
    category: 'Websites',
    industry: 'Café Website',
    description:
      'A food-and-hospitality website demonstration with menu highlights and visitor enquiry options.',
    features: ['Menu highlights', 'Opening hours', 'WhatsApp enquiries', 'Responsive design'],
    url: 'https://mazuri-cafe12.vercel.app/',
    accent: 'from-amber-400 to-rose-400',
    kind: 'Demonstration',
  },
];

export const PORTFOLIO_FILTERS = ['All Projects', 'Websites', 'Automation', 'SaaS Products', 'Creative Work'];
