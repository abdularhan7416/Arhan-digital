import type { Faq } from '@/data/faqs';

export interface Service {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  features: string[];
  tools: string[];
  cta: string;
  whatsappKind: 'automation' | 'website' | 'general' | 'demo';
  whatsappNote?: string;
  benefits: string[];
  useCases: string[];
  deliverables: string[];
  faqs: Faq[];
}

export const SERVICES: Service[] = [
  {
    slug: 'whatsapp-automation',
    number: '01',
    name: 'WhatsApp Business Automation',
    shortName: 'WhatsApp Automation',
    description: 'Give your customers instant answers and collect enquiries even when your team is busy.',
    longDescription:
      'Your customers already message you on WhatsApp. We turn those messages into an automated system that greets customers instantly, answers common questions, shares your menu or catalogue, and collects enquiries — day and night — while keeping you in control of real conversations.',
    features: [
      'Automated welcome messages',
      'Interactive reply buttons',
      'Product and service catalogues',
      'Digital menu sharing',
      'Appointment enquiries',
      'Table reservation enquiries',
      'Hotel room enquiries',
      'Frequently asked questions',
      'Location sharing',
      'Lead collection',
      'Google Sheets integration',
      'Customer follow-up workflows',
      'Human agent handover',
      'WhatsApp Business API workflow setup',
    ],
    tools: ['Pabbly Chatflow', 'ManyChat', 'n8n', 'Supported WhatsApp Business integrations'],
    cta: 'See WhatsApp Automation Demo',
    whatsappKind: 'automation',
    benefits: [
      'Instant replies at any hour — even at midnight or during rush hour',
      'No enquiry lost because staff were busy with another customer',
      'Enquiries automatically organized into a sheet you already use',
      'Customers get buttons and menus instead of waiting for typed answers',
    ],
    useCases: [
      'Restaurants sharing digital menus and collecting table bookings',
      'Hotels answering room enquiries and sharing location instantly',
      'Clinics organizing appointment requests and timings',
      'Salons and gyms collecting booking and membership enquiries',
    ],
    deliverables: [
      'Complete automated WhatsApp conversation flow built for your business',
      'Interactive buttons, menus and FAQ responses set up with your content',
      'Lead capture into Google Sheets or your preferred tool',
      'Owner notifications and follow-up workflow',
      'Handover to a human agent for complex conversations',
      'Training on how to monitor and update your flow',
    ],
    faqs: [
      {
        question: 'Do I need WhatsApp Business API?',
        answer:
          'For full automation with buttons and catalogues, yes — we set up the WhatsApp Business API workflow for you and guide you through the platform requirements. We explain any platform fees upfront before you commit.',
      },
      {
        question: 'Will customers know they are talking to automation?',
        answer:
          'The flow is transparent and helpful, and complex questions are handed over to a human. Most customers simply appreciate the instant reply.',
      },
    ],
  },
  {
    slug: 'instagram-automation',
    number: '02',
    name: 'Instagram Automation',
    shortName: 'Instagram Automation',
    description: 'Turn Instagram comments, story replies and direct messages into organized business enquiries.',
    longDescription:
      'Enquiries hide in your Instagram comments and DMs — "price?", "interested", "details please". We set up automation that replies to those signals instantly, sends product information by DM, and moves serious customers to WhatsApp, so no comment goes unanswered again.',
    features: [
      'Automatic DM replies',
      'Comment-to-DM automation',
      'Keyword-based responses',
      'Story reply automation',
      'Product information sharing',
      'Lead generation',
      'Booking enquiries',
      'WhatsApp redirection',
      'Customer support flows',
      'Human handover',
    ],
    tools: ['ManyChat', 'Supported Instagram integrations'],
    cta: 'Automate My Instagram',
    whatsappKind: 'automation',
    benefits: [
      'Every "price?" comment gets an answer in seconds',
      'Story replies become instant product information',
      'Serious enquiries move to WhatsApp automatically',
      'Your team stops copying and pasting the same replies',
    ],
    useCases: [
      'Product businesses answering price and availability questions',
      'Restaurants and cafés sharing menus from stories',
      'Salons and studios collecting booking enquiries from posts',
    ],
    deliverables: [
      'Keyword-triggered comment and DM flows built around your content',
      'Story reply automation with your links and offers',
      'WhatsApp redirection for serious enquiries',
      'Lead logging and human handover setup',
      'A walkthrough so you can manage the system confidently',
    ],
    faqs: [
      {
        question: 'Does this work with a personal Instagram account?',
        answer:
          'Automation requires a professional (business or creator) Instagram account connected to a Facebook page. We help you set that up if needed.',
      },
      {
        question: 'Can automation reply to comments publicly?',
        answer:
          'Yes — flows can reply publicly to the comment and also send a private DM with details, which keeps your engagement high while informing the customer.',
      },
    ],
  },
  {
    slug: 'email-automation',
    number: '03',
    name: 'Gmail and Email Automation',
    shortName: 'Email Automation',
    description: 'Reduce repetitive email work and keep important customer enquiries organized.',
    longDescription:
      'Email inboxes bury important enquiries under noise. We build email workflows that sort incoming mail, answer the repetitive ones, highlight high-priority customers and notify you about real leads — so your inbox supports the business instead of distracting it.',
    features: [
      'Automatic email responses',
      'Email categorization',
      'High-priority email detection',
      'Customer support workflows',
      'AI-assisted email summaries',
      'Lead notifications',
      'Follow-up reminders',
      'Google Sheets integration',
      'Contact form email automation',
      'Consent-based email campaigns',
      'Customer enquiry management',
    ],
    tools: ['Gmail', 'n8n', 'Make.com', 'Zapier', 'Pabbly Connect', 'Google Sheets'],
    cta: 'Automate My Emails',
    whatsappKind: 'automation',
    benefits: [
      'Important enquiries rise to the top automatically',
      'Repetitive questions get instant, consistent answers',
      'Contact form submissions reach the right person immediately',
      'Follow-ups are reminded, not forgotten',
    ],
    useCases: [
      'Businesses drowning in the same customer questions every day',
      'Teams wanting website form submissions routed and notified',
      'Owners who want a daily summary of enquiries that matter',
    ],
    deliverables: [
      'Email classification and priority rules for your inbox',
      'Automatic reply templates for common questions',
      'Lead notifications to your email or WhatsApp',
      'Sheets integration for enquiry records',
      'Consent-based campaign setup if you run newsletters',
    ],
    faqs: [
      {
        question: 'Will automated replies send without my approval?',
        answer:
          'Automatic replies are only sent for the question categories you approve in advance. Anything unusual is left for you, with a summary and priority flag.',
      },
      {
        question: 'Do you send bulk spam emails?',
        answer:
          'No. Any email campaigns we set up are strictly consent-based — for customers who have opted in to hear from you.',
      },
    ],
  },
  {
    slug: 'website-development',
    number: '04',
    name: 'Website Design and Development',
    shortName: 'Website Development',
    description: 'Beautiful, responsive and SEO-friendly websites designed to turn visitors into customers.',
    longDescription:
      'Your website is often the first conversation a customer has with your business. We design and build fast, modern, mobile-friendly websites for every industry — with clear calls to action, WhatsApp integration, enquiry systems and the SEO foundation your business needs to be found.',
    features: [
      'Business websites',
      'Restaurant and café websites',
      'Hotel websites',
      'Gym and fitness websites',
      'Salon websites',
      'Clinic websites',
      'Real estate websites',
      'Portfolio websites',
      'Landing pages',
      'Front-end development',
      'Responsive web design',
      'Website redesign',
      'Contact forms',
      'WhatsApp integration',
      'Booking enquiry systems',
      'Dashboard development',
      'Database integration',
      'Website deployment',
      'Website maintenance',
      'Website testing and bug fixes',
    ],
    tools: ['React', 'Next.js', 'WordPress', 'Supabase', 'GitHub', 'Vercel', 'AI-assisted development tools'],
    cta: 'Build My Website',
    whatsappKind: 'website',
    benefits: [
      'A modern, trustworthy first impression on every device',
      'Fast loading pages built for mobile customers',
      'Enquiry forms and WhatsApp buttons that generate leads',
      'SEO foundations so Google can find your business',
    ],
    useCases: [
      'A restaurant needing menu, location and table enquiries online',
      'A hotel presenting rooms and collecting booking requests',
      'A gym or salon with plans, services and enquiry buttons',
      'A professional or startup needing a portfolio or landing page',
    ],
    deliverables: [
      'A responsive, SEO-friendly website designed for your business',
      'Contact forms with secure enquiry storage and notifications',
      'WhatsApp integration with prefilled messages',
      'Deployment, testing and launch on your own domain',
      'Agreed maintenance and support after launch',
    ],
    faqs: [
      {
        question: 'Can I update the website myself after launch?',
        answer:
          'Yes — we can build on platforms that let you edit content yourself, and we hand over clear instructions. Or we can handle updates for you under a maintenance plan.',
      },
      {
        question: 'How long does a website take?',
        answer:
          'A landing page takes days; a full business website usually takes a few weeks depending on content and features. You get a written timeline before we start.',
      },
    ],
  },
  {
    slug: 'seo-digital-marketing',
    number: '05',
    name: 'SEO and Digital Marketing',
    shortName: 'SEO & Marketing',
    description: 'Help potential customers discover your business when they search online.',
    longDescription:
      'Customers search before they buy — and most never scroll past the first page. We provide honest, ethical SEO and digital marketing: technical fixes, local SEO, content and consistent social media creatives that help your business get discovered over time. Search rankings depend on many factors and no one can guarantee specific positions, but the right foundations always improve your chances.',
    features: [
      'Website SEO audits',
      'Keyword research',
      'Competitor research',
      'On-page SEO',
      'Technical SEO',
      'Local SEO',
      'Google Business Profile optimization',
      'Google Search Console setup',
      'Website indexing support',
      'XML sitemap creation',
      'Schema markup',
      'Meta titles and descriptions',
      'Image optimization',
      'Website speed improvements',
      'SEO blog writing',
      'Internal linking',
      'Ethical backlink outreach',
      'Monthly performance reporting',
    ],
    tools: ['Google Search Console', 'Google Analytics 4', 'Google Business Profile', 'Canva'],
    cta: 'Request a Free SEO Review',
    whatsappKind: 'general',
    whatsappNote: 'Free SEO Review',
    benefits: [
      'A clear picture of what is holding your website back',
      'Better visibility for local and "near me" searches over time',
      'Content that answers real customer questions',
      'Monthly reporting you can actually understand',
    ],
    useCases: [
      'Local businesses that cannot be found on Google',
      'Websites with good design but no traffic',
      'Businesses needing consistent social media creatives and captions',
    ],
    deliverables: [
      'A full SEO audit with prioritized, explained recommendations',
      'Keyword and competitor research for your market',
      'On-page and technical fixes applied to your website',
      'Google Business Profile and Search Console setup',
      'Optional monthly content and performance reporting',
    ],
    faqs: [
      {
        question: 'Do you guarantee first page rankings?',
        answer:
          'No — and you should be wary of anyone who does. Rankings depend on many factors outside any agency\'s control. We do transparent, ethical work and report progress honestly every month.',
      },
      {
        question: 'How long until SEO shows results?',
        answer:
          'SEO is a long-term effort. Technical fixes can show effects in weeks, but meaningful search visibility usually takes months of consistent work. We set expectations honestly before starting.',
      },
    ],
  },
  {
    slug: 'ai-video-creation',
    number: '06',
    name: 'AI Video Creation',
    shortName: 'AI Video Creation',
    description: 'Bring your brand to life with engaging AI-assisted promotional videos and social media content.',
    longDescription:
      'Short vertical video is where customers discover businesses today. We create AI-assisted promotional videos — reels, shorts, product ads and avatar videos with professional voiceovers, scripts, subtitles and multilingual options — produced quickly and affordably for small businesses.',
    features: [
      'Instagram Reels',
      'YouTube Shorts',
      'Business promotional videos',
      'Product advertisements',
      'Restaurant promotional videos',
      'Real estate videos',
      'AI avatar videos',
      'AI voiceovers',
      'Video scripts',
      'Subtitles and captions',
      'Multilingual content',
      'Video editing',
      'Brand storytelling',
    ],
    tools: ['Google Flow', 'Canva', 'HeyGen', 'AI creative tools'],
    cta: 'Create My Promotional Video',
    whatsappKind: 'general',
    whatsappNote: 'AI Video Creation',
    benefits: [
      'Professional video without a production budget',
      'Voiceovers and captions in multiple languages',
      'Consistent content for reels and shorts',
      'A brand story customers remember',
    ],
    useCases: [
      'Restaurants showcasing weekly specials as reels',
      'Real estate walkthroughs from property photos',
      'Clinics and professionals explaining services with AI avatars',
    ],
    deliverables: [
      'Video concepts and scripts written for your business',
      'Finished vertical videos with voiceover, music and captions',
      'Multilingual versions if needed',
      'Formatted exports for Instagram, YouTube and WhatsApp status',
    ],
    faqs: [
      {
        question: 'What do I need to provide?',
        answer:
          'Photos or short clips of your business, and a word about what you want customers to know. We handle the script, voiceover, editing and captions.',
      },
      {
        question: 'Can you make videos in my language?',
        answer:
          'Yes — AI voiceovers and subtitles support multiple languages, so one video can serve customers in English, Hindi, Telugu and more.',
      },
    ],
  },
  {
    slug: 'business-automation',
    number: '07',
    name: 'Digital Marketing and Creative Design',
    shortName: 'Marketing & Design',
    description: 'Consistent content, creatives and campaigns that grow your online presence organically.',
    longDescription:
      'Growing online takes consistency: a plan, good creatives, the right captions and hashtags, and content that speaks to your customers. We handle social media planning and design, promotional banners, landing pages and blog content — everything that keeps your business visible week after week.',
    features: [
      'Social media content planning',
      'Instagram content creation',
      'Social media posters',
      'Promotional banners',
      'Canva graphic design',
      'Content calendars',
      'Caption writing',
      'Hashtag research',
      'Organic marketing',
      'Business branding',
      'Marketing copywriting',
      'Lead generation landing pages',
      'Blog content creation',
    ],
    tools: ['Canva', 'Instagram', 'Meta Business Suite', 'Google Analytics 4'],
    cta: 'Grow My Online Presence',
    whatsappKind: 'general',
    whatsappNote: 'Digital Marketing',
    benefits: [
      'A consistent posting plan instead of random last-minute posts',
      'Professional creatives that match your brand',
      'Captions and hashtags researched for your audience',
      'Landing pages designed to collect leads',
    ],
    useCases: [
      'Businesses posting inconsistently with no content plan',
      'Brands needing posters, banners and creatives every month',
      'Campaigns needing a dedicated lead generation landing page',
    ],
    deliverables: [
      'A monthly content calendar for your channels',
      'Designed posters, banners and creatives',
      'Written captions with researched hashtags',
      'Lead generation landing pages and blog content on request',
    ],
    faqs: [
      {
        question: 'Do you run paid ad campaigns?',
        answer:
          'Yes. We offer Google Search and Meta campaigns with a separately approved ad budget. See Paid Advertising for details.',
      },
      {
        question: 'Can you write content in my brand voice?',
        answer:
          'Yes — we start from your existing materials and how you talk about your business, and keep the voice consistent across every post.',
      },
    ],
  },
  {
    slug: 'workflow-automation',
    number: '08',
    name: 'Business Workflow Automation',
    shortName: 'Workflow Automation',
    description: 'Connect your tools, automate repetitive work and keep customer information organized.',
    longDescription:
      'Every business has repetitive work: copying leads into sheets, sending the same reminders, updating records by hand. We build workflow automations that connect your forms, sheets, CRM and notifications — so information flows to the right place by itself and your team focuses on customers.',
    features: [
      'Lead management systems',
      'Google Sheets automation',
      'CRM integration',
      'Automated notifications',
      'Customer follow-up workflows',
      'Form-to-database automation',
      'Appointment reminders',
      'Excel and Google Sheets reporting',
      'Notion workspace setup',
      'Repetitive task automation',
      'AI-assisted business workflows',
    ],
    tools: ['n8n', 'Make.com', 'Zapier', 'Pabbly Connect', 'Notion', 'Google Sheets', 'Excel', 'Supported CRM integrations'],
    cta: 'Discuss My Workflow',
    whatsappKind: 'general',
    whatsappNote: 'Workflow Automation',
    benefits: [
      'Leads captured and organized automatically',
      'Follow-ups and reminders sent on time, every time',
      'Fewer manual errors and copy-paste hours',
      'Reporting that builds itself',
    ],
    useCases: [
      'Lead forms that write straight into a sheet and notify the owner',
      'Appointment reminders sent automatically by WhatsApp or email',
      'A Notion or Sheets workspace that organizes the whole business',
    ],
    deliverables: [
      'A mapped-out automation plan for your current workflow',
      'Working integrations between your forms, sheets, CRM and notifications',
      'Automated reminders and follow-up sequences',
      'Documentation and training so you can operate it confidently',
    ],
    faqs: [
      {
        question: 'Do I need to change the tools I already use?',
        answer:
          'Usually no. We connect the tools you already use — Google Sheets, WhatsApp, Gmail, your CRM — and only suggest a change when a tool genuinely cannot do the job.',
      },
      {
        question: 'What if the automation breaks?',
        answer:
          'Workflows include an agreed support period, and optional monitoring and maintenance plans are available so issues are fixed quickly.',
      },
    ],
  },
  {
    slug: 'reviewqr',
    number: '09',
    name: 'ReviewQR — QR Customer Feedback System',
    shortName: 'ReviewQR',
    description:
      'Collect customer feedback through a simple QR code and understand customer experiences through a personal business dashboard.',
    longDescription:
      'ReviewQR is our own product. Put a unique QR code on the table, receipt or reception desk; customers scan and rate their experience in under a minute; and you review ratings, comments and trends in a private dashboard built for your business.',
    features: [
      'Unique business QR codes',
      'Mobile-friendly feedback forms',
      'Customer ratings',
      'Private feedback dashboard',
      'Category-based feedback',
      'Feedback analytics',
      'Customer experience insights',
      'Downloadable QR codes',
      'Optional Google review links available equally to all customers regardless of rating',
    ],
    tools: ['ReviewQR (our own product)'],
    cta: 'Explore ReviewQR',
    whatsappKind: 'general',
    whatsappNote: 'ReviewQR',
    benefits: [
      'Hear from the silent majority who never complain — they just leave',
      'Spot patterns in feedback by category: service, food, cleanliness and more',
      'See ratings and trends in a dashboard made for business owners',
      'Every customer gets the same fair, optional review link',
    ],
    useCases: [
      'Restaurants and cafés collecting table-side feedback',
      'Hotels gathering guest experience insights across stays',
      'Salons, clinics and gyms understanding service quality over time',
    ],
    deliverables: [
      'Your unique, downloadable business QR code',
      'A mobile-friendly feedback form with ratings and categories',
      'A private dashboard with feedback analytics and comments',
      'Optional equal review link for all customers',
    ],
    faqs: [
      {
        question: 'How do customers give feedback?',
        answer:
          'They scan your QR code with any phone camera — no app needed — and complete a short mobile-friendly form with a star rating and optional comment.',
      },
      {
        question: 'Can I try it before deciding?',
        answer:
          'Yes — the live demo at reviewqr-five.vercel.app/demo works with sample data so you can experience the full flow as a customer and as the owner.',
      },
    ],
  },
  {
    "slug": "paid-advertising",
    "number": "10",
    "name": "Google Ads & Meta Ads",
    "shortName": "Paid Advertising",
    "description": "Reach customers with Google Search and click-to-WhatsApp ads on Facebook and Instagram. Track clicks, enquiries and cost per lead.",
    "longDescription": "Want more room enquiries for quiet weekdays? We plan Google Search or Meta ads around your offer, write the ads and help you track enquiries. You approve the campaign and budget before launch. Ad spend is separate from our fee.",
    "features": [
      "Google Search keyword research and exclusions",
      "Facebook and Instagram ads that open WhatsApp",
      "Landing page and enquiry tracking checks",
      "Campaign review and recommendations"
    ],
    "tools": [
      "Google Ads",
      "Meta Ads Manager",
      "WhatsApp Business",
      "Google Analytics"
    ],
    "cta": "Discuss my ad budget",
    "whatsappKind": "general",
    "whatsappNote": "Google Ads or Meta ads",
    "benefits": [
      "Choose a location and audience that fit your offer",
      "See which ads start conversations",
      "Compare the cost of genuine enquiries across campaigns"
    ],
    "useCases": [
      "Hotels can reach guests searching for rooms near a venue.",
      "Resorts can promote a weekday stay with a WhatsApp enquiry button.",
      "Restaurants can collect group dining requests for a specific date."
    ],
    "deliverables": [
      "Campaign plan with audience, offer and proposed spend",
      "Ad copy and a clear route to a call, form or chat",
      "Report covering spend, clicks, click-through rate and measurable leads"
    ],
    "faqs": [
      {
        "question": "What is pay-per-click (PPC)?",
        "answer": "With PPC you pay for each ad click. Other campaigns can charge for impressions. We explain the billing method before you approve a campaign."
      },
      {
        "question": "How do you measure results?",
        "answer": "Click-through rate (CTR) is the percentage of impressions that lead to clicks. For example, 20 clicks from 1,000 impressions is 2% CTR. We compare spend with genuine enquiries and ask your team which became bookings. A WhatsApp click alone does not count as a booking."
      },
      {
        "question": "Who pays for the ads?",
        "answer": "You pay Google or Meta directly through your own ad account. We quote setup and management separately. You approve the budget before launch."
      },
      {
        "question": "Can you guarantee bookings?",
        "answer": "No. Demand, availability, prices and response times all affect bookings. We review lead quality with you before recommending changes."
      }
    ]
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
