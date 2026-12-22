export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {question:"How many AI videos do I get for ₹2,999?",answer:"One vertical promotional video up to 30 seconds, including a short script, captions, music and one round of edits. Additional versions are quoted separately."},
  {question:"Do I pay for automation every month?",answer:"Setup is a one-time fee from ₹4,999 each for WhatsApp or Instagram, and ₹3,999 for Gmail. Optional support costs ₹1,999 a month per channel. Your platform or messaging provider may still charge you separately."},
  {
    question: 'What services does Arhan Digital provide?',
    answer:
      'We provide WhatsApp and Instagram automation, Gmail and email automation, website design and development, SEO and digital marketing, AI video creation, graphic design, business workflow automation, and our own QR feedback product, ReviewQR. You can purchase a single service or combine several into one project.',
  },
  {
    question: 'How does WhatsApp automation work?',
    answer:
      'When a customer messages your business number, an automated flow replies instantly — greeting them, sharing your menu or service information, and offering buttons like "View Menu" or "Book Now". Their enquiry is saved to a sheet or dashboard and you get notified. Complex conversations are handed over to you or your staff.',
  },
  {
    question: 'Can I get a free demonstration?',
    answer:
      'Yes. We offer a free 5-minute demo tailored to your business — on WhatsApp or a call. You will see a working example built around your industry before you decide anything.',
  },
  {
    question: 'Can you automate Instagram messages?',
    answer:
      'Yes. We set up automatic DM replies, comment-to-DM automation, keyword-based responses and story reply automation using tools like ManyChat, with human handover for serious enquiries.',
  },
  {
    question: 'Can automation work outside business hours?',
    answer:
      'Yes — that is one of the biggest benefits. Automated replies work 24/7, so customers get instant answers at night, on weekends and during holidays. Enquiries are collected and waiting for you when you are back.',
  },
  {
    question: 'Can you build a website for my business?',
    answer:
      'Yes. We build responsive, SEO-friendly websites for restaurants, hotels, gyms, salons, clinics, real estate, professionals and many other industries — from simple landing pages to full business websites with enquiry systems and dashboards.',
  },
  {
    question: 'Can you improve my existing website?',
    answer:
      'Yes. We redesign and improve existing websites — better speed, modern design, mobile responsiveness, SEO fixes and new features like WhatsApp integration, contact forms or booking enquiries.',
  },
  {
    question: 'How much does a website cost?',
    answer:
      'Standalone websites start at ₹9,999. Digital Starter begins at ₹14,999 with basic SEO, WhatsApp and Google Maps integration. We confirm the final scope in writing.',
  },
  {
    question: 'How long does development take?',
    answer:
      'Timelines depend on the scope of the project. A simple landing page takes days, a full business website typically takes a few weeks, and automation setups are often faster. You get a clear timeline in writing before work begins.',
  },
  {
    question: 'Do you provide international services?',
    answer:
      'Yes. While we are based in Hyderabad, India, we work with businesses in India, the UAE, the USA, the UK and worldwide. Communication happens over WhatsApp, email and calls — whatever suits you.',
  },
  {
    question: 'Are third-party software charges included?',
    answer:
      'No. Automation platforms (like ManyChat, Pabbly or n8n hosting), WhatsApp Business API fees, domain, hosting and similar third-party subscriptions carry their own platform fees, which are separate from our service charges. We always tell you about these costs upfront — before you commit.',
  },
  {
    question: 'Can I manage my website after launch?',
    answer:
      'Yes. We can hand over a website you can edit yourself, or handle updates for you under a maintenance arrangement — your choice. Either way, you own your website and its content.',
  },
  {
    question: 'Do you provide ongoing support?',
    answer:
      'Yes. Every project includes an agreed support period after launch, and ongoing support and improvement plans are available. We stay reachable on WhatsApp.',
  },
  {
    question: 'Can I purchase only one service?',
    answer:
      'Absolutely. You do not need a package — you can hire us for just website development, just automation, just SEO, or any single service. Packages exist for businesses that want multiple services together.',
  },
  {
    question: 'What is ReviewQR?',
    answer:
      'ReviewQR is our own QR-based customer feedback product. You get a unique QR code for your business, customers scan and rate their experience in under a minute, and you review ratings, comments and trends in a private dashboard. Try the live demo on our ReviewQR page.',
  },
];

export const SERVICE_FAQS: Record<string, Faq[]> = {};
