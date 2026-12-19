export interface ArticleSection {
  id: string;
  heading: string;
  body: string[];
}

export interface Article {
  slug: string;
  title: string;
  seoTitle?: string; metaDescription: string;
  category: string;
  date: string;
  readingTime: string;
  author: string;
  excerpt: string;
  coverImage?: string | null;
  sections: ArticleSection[];
  related: string[];
}

export const BLOG_CATEGORIES = [
  'WhatsApp Automation',
  'Instagram Automation',
  'AI Tools',
  'Website Development',
  'Local SEO',
  'Digital Marketing',
  'Business Automation',
  'Customer Feedback',
];

export const ARTICLES: Article[] = [
  {
    slug: 'whatsapp-automation-restaurants',
    title: 'How WhatsApp Automation Can Help Restaurants Handle Customer Enquiries',
    metaDescription:
      'Learn how WhatsApp automation helps restaurants answer menu requests, table enquiries and reservation questions instantly — even outside opening hours.',
    category: 'WhatsApp Automation',
    date: '2025-11-18',
    readingTime: '5 min read',
    author: 'Syed Abdul Rahman',
    excerpt:
      'Most restaurant enquiries arrive on WhatsApp when the front desk is busy. Automation can answer the common ones instantly and pass the rest to your team.',
    sections: [
      {
        id: 'the-problem',
        heading: 'The everyday enquiry problem',
        body: [
          'Restaurants receive the same questions again and again: "Can you share your menu?", "Do you have a table for four tonight?", "Where are you located?" Each one arrives on WhatsApp, often during peak service when staff are busy with guests in the room.',
          'When replies take too long, customers simply call the next restaurant on their list. The food and service may be excellent, but the enquiry was lost before anyone saw it.',
        ],
      },
      {
        id: 'what-automation-does',
        heading: 'What WhatsApp automation actually does',
        body: [
          'An automated WhatsApp workflow greets the customer the moment they message your business number. It can share a digital menu, present buttons like "View Menu", "Book a Table" or "Get Directions", and collect the customer\'s name, party size and preferred time.',
          'The enquiry is saved into a Google Sheet or simple dashboard, and a notification can be sent to the owner by email or WhatsApp. If a question needs a human — a large banquet request, for example — the conversation is handed over to a staff member.',
        ],
      },
      {
        id: 'practical-example',
        heading: 'A practical example',
        body: [
          'A customer messages at 9 pm asking about a table. The automation replies instantly with a welcome message and three buttons. The customer taps "Book a Table", chooses a time from the options, and their name and phone number are captured.',
          'The next morning, the owner opens the sheet and sees last night\'s enquiries — including one large party request that gets a personal follow-up call. Nothing was written down on paper, and nothing was missed.',
        ],
      },
      {
        id: 'getting-started',
        heading: 'Getting started',
        body: [
          'Start with the three or four questions your staff answer most often. Build the automated flow around those, add your digital menu, and connect enquiry collection to a sheet you already check.',
          'Arhan Digital sets up WhatsApp automation for restaurants, cafés and hotels using tools such as Pabbly Chatflow, ManyChat and n8n. If you want to see how this would look for your restaurant, request a free 5-minute demo and we will show you a working example with your own menu content.',
        ],
      },
    ],
    related: ['instagram-dm-automation-leads', 'local-business-website'],
  },
  {
    slug: 'local-business-website',
    title: 'Why Local Businesses Need a Professional Website',
    metaDescription:
      'A professional website helps local businesses build trust, appear on Google and turn searches into enquiries. Here is what a good small business website includes.',
    category: 'Local SEO',
    date: '2025-11-25',
    readingTime: '5 min read',
    author: 'Syed Abdul Rahman',
    excerpt:
      'Customers judge a local business within seconds of opening its website. Here is what separates a professional presence from a forgotten one.',
    sections: [
      {
        id: 'first-impressions',
        heading: 'Your website is your first impression',
        body: [
          'Before a customer visits your shop, restaurant or clinic, they usually check your website — or discover you do not have one. An outdated or missing website quietly sends the message that the business is not active.',
          'A clean, fast, mobile-friendly website does the opposite: it shows your services, your location and your reviews in seconds, and gives the customer a clear next step — call, WhatsApp or fill a form.',
        ],
      },
      {
        id: 'what-included',
        heading: 'What a good small business website includes',
        body: [
          'The essentials have not changed: a clear description of what you do, your service list or menu, photos, opening hours, location with a map, and one obvious way to contact you. WhatsApp integration matters especially in India — many customers prefer messaging to calling.',
          'Behind the scenes, the site should load quickly on mobile data, display properly on every screen size, and include basic on-page SEO so Google can understand what your business offers and where it is located.',
        ],
      },
      {
        id: 'beyond-brochure',
        heading: 'A website that works, not just a brochure',
        body: [
          'Modern websites can do more than display information. A contact form can save enquiries to a sheet and notify you instantly. A WhatsApp button can open a pre-filled message. A QR feedback system can collect customer opinions after a visit.',
          'These small systems turn a static website into a working part of the business — one that collects enquiries while you focus on customers in front of you.',
        ],
      },
      {
        id: 'next-step',
        heading: 'The next step',
        body: [
          'If your website has not been updated in years, or you rely only on social media profiles, you are easier to replace than you think. A professional website is usually the fastest upgrade a local business can make.',
          'Arhan Digital builds websites for restaurants, gyms, salons, clinics, hotels and other local businesses. Explore our work to see examples, or request a free demo to discuss your business.',
        ],
      },
    ],
    related: ['whatsapp-automation-restaurants', 'qr-feedback-systems'],
  },
  {
    slug: 'instagram-dm-automation-leads',
    title: 'How Instagram DM Automation Helps Manage Leads',
    metaDescription:
      'Instagram comments and DMs are full of hidden enquiries. Learn how DM automation turns comments, story replies and messages into organized business leads.',
    category: 'Instagram Automation',
    date: '2025-12-02',
    readingTime: '4 min read',
    author: 'Syed Abdul Rahman',
    excerpt:
      '"Price please", "DM sent", "Interested" — Instagram enquiries are easy to miss. Automation captures them the moment they happen.',
    sections: [
      {
        id: 'hidden-leads',
        heading: 'Enquiries hidden in comments and DMs',
        body: [
          'On a typical business Instagram post, the comment section fills with "Price?", "Interested", "Share details" — and story replies ask the same questions privately. Replying to each one manually is slow, and missing them means the customer moves on.',
          'Instagram DM automation watches for keywords in comments and messages, then sends an automatic reply: product details, price ranges, booking links or a WhatsApp redirect for serious enquiries.',
        ],
      },
      {
        id: 'how-it-works',
        heading: 'How a typical flow works',
        body: [
          'A customer comments "PRICE" on a product post. Within seconds, automation sends the comment a reply like "Details sent to your DM" and delivers a direct message with the information, plus a button to continue on WhatsApp.',
          'The enquiry is logged with the customer\'s username and the keyword they used. Story replies can trigger the same flows, so a simple "MENU" reply to a story returns the menu link instantly.',
        ],
      },
      {
        id: 'human-handover',
        heading: 'Automation plus the human touch',
        body: [
          'Automation answers the repetitive 80 percent; your team handles the conversations that matter. When an enquiry is serious — a bulk order, a booking with a date — the flow hands the conversation to a person with all the context already collected.',
          'Tools like ManyChat make this possible for Instagram business accounts without any coding.',
        ],
      },
      {
        id: 'start',
        heading: 'Start with one keyword',
        body: [
          'You do not need to automate everything on day one. Pick your most common question, set up one keyword flow, and measure how many enquiries you stop missing.',
          'Arhan Digital sets up Instagram automation for businesses of every size. Ask for a free demo and we will show you a live example built around your content.',
        ],
      },
    ],
    related: ['whatsapp-automation-restaurants', 'ai-videos-promote-business'],
  },
  {
    slug: 'ai-videos-promote-business',
    title: 'How AI-Generated Videos Can Promote Your Business',
    metaDescription:
      'AI-assisted video production makes professional promotional content affordable for small businesses. Here is how AI videos, avatars and voiceovers work in practice.',
    category: 'AI Tools',
    date: '2025-12-09',
    readingTime: '4 min read',
    author: 'Syed Abdul Rahman',
    excerpt:
      'Short vertical video is where customers are. AI tools make it possible for small businesses to publish professional reels without a production budget.',
    sections: [
      {
        id: 'why-video',
        heading: 'Why short video, why now',
        body: [
          'Instagram Reels and YouTube Shorts are where local customers discover new businesses. A 20-second vertical video of your dish, room, service or product communicates more than a photo gallery ever could.',
          'The obstacle was always production cost. AI-assisted tools have changed that: scripts, voiceovers, avatars, captions and editing can now be produced quickly and affordably.',
        ],
      },
      {
        id: 'what-is-possible',
        heading: 'What AI video can do for a small business',
        body: [
          'A restaurant can publish a weekly reel of its specials with a professional voiceover in any language. A clinic can explain a service with a clean AI avatar presenter. A real estate agency can turn property photos into a narrated walkthrough with captions and background music.',
          'Scripts and subtitles make the content accessible, and multilingual voiceovers let the same video serve customers in English, Hindi, Telugu and beyond.',
        ],
      },
      {
        id: 'quality-matters',
        heading: 'AI is the tool, not the strategy',
        body: [
          'The businesses that win with AI video still start with a clear message: what the customer should feel, know and do after watching. AI accelerates production; the brief, the script and the brand story still need a human.',
          'That is the right way to use these tools — professional output, guided by someone who understands your business and your customers.',
        ],
      },
      {
        id: 'start',
        heading: 'Getting started',
        body: [
          'Begin with one video: your most-asked-about product or service, in a 9:16 vertical format, with captions. Publish it, watch how customers respond, and build from there.',
          'Arhan Digital creates AI-assisted promotional videos, reels and advertisements for businesses across industries. Request a sample video concept for your business in a free demo.',
        ],
      },
    ],
    related: ['instagram-dm-automation-leads', 'local-business-website'],
  },
  {
    slug: 'qr-feedback-systems',
    title: 'How QR Feedback Systems Help Business Owners Understand Customers',
    metaDescription:
      'QR code feedback systems let customers share their experience in seconds and give business owners a private dashboard of ratings, comments and trends.',
    category: 'Customer Feedback',
    date: '2025-12-15',
    readingTime: '4 min read',
    author: 'Syed Abdul Rahman',
    excerpt:
      'Most customers never tell you what they thought — they just never come back. A QR feedback system gives them a 30-second way to be heard.',
    sections: [
      {
        id: 'silent-problem',
        heading: 'The silent, unhappy customer',
        body: [
          'For every customer who complains, many more simply say nothing and do not return. Traditional feedback — comment boxes, long surveys, follow-up calls — asks too much effort from someone who is already walking out the door.',
          'A QR feedback system removes the friction. The customer scans a code on the table, the receipt or the reception desk, taps a star rating, optionally adds a comment, and is done in under a minute.',
        ],
      },
      {
        id: 'what-owner-sees',
        heading: 'What the owner sees',
        body: [
          'Every scan lands in a private dashboard: ratings over time, category-based feedback such as food, service or cleanliness, and individual comments you can read and act on.',
          'Patterns become visible quickly. A run of three-star ratings mentioning "slow service at dinner" is something you can actually fix — something you would never have learned from silent customers.',
        ],
      },
      {
        id: 'honest-feedback',
        heading: 'Honest feedback, fair treatment',
        body: [
          'A well-designed feedback system keeps private comments private and treats every customer the same. Good and bad experiences reach you directly, without the distortion of public review pressure.',
          'If you also want happy customers to post public reviews, the fair approach is to offer the same optional public review link to every customer — never filtering by rating.',
        ],
      },
      {
        id: 'reviewqr',
        heading: 'ReviewQR — our own feedback product',
        body: [
          'This is exactly why we built ReviewQR: unique QR codes for your business, a mobile-friendly feedback form, star ratings, category comments and a private analytics dashboard for the owner.',
          'You can try the live demo with sample data at reviewqr-five.vercel.app/demo, or read more on our ReviewQR page and ask us anything on WhatsApp.',
        ],
      },
    ],
    related: ['local-business-website', 'whatsapp-automation-restaurants'],
  },
];
