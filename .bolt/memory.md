# Project memory

## Product intent & audience

- **Arhan Digital**: agency website for Syed (founder, Hyderabad, India) selling WhatsApp/Instagram automation, web development, SEO, AI videos, digital marketing; flagship product **ReviewQR** (QR feedback system with live demo links).
- Audience: directors, founders, marketing leaders and operations leaders at established organisations, including real estate developers, hospitality groups, manufacturing and distribution companies, healthcare networks, education groups, retail/e-commerce brands, professional services and technology/SaaS companies across India and selected international markets. Do not position the agency as a low-cost local-business website or social-media vendor.
- Primary conversion: a professional project enquiry and tailored proposal. WhatsApp (+91 63052 76876) remains a secondary direct contact route with prefilled, URL-encoded messages.
- Contact: +91 63052 76876, abdularhan7416@gmail.com, Hyderabad, India. Tagline: "Automate. Create. Grow."

## Brand personality & voice

- Honest, no-fabrication policy: no fake testimonials, client logos, achievements, stats, ratings, reviews, or invented office address; sample data in demos must be labelled as sample.
- Premium, calm and credible; business-outcome-focused language for senior decision-makers. Emphasise digital platforms, connected operations, governance, measurable growth, delivery milestones and documented handover. Never invent enterprise clients, testimonials, partner badges, metrics or outcomes.

## Visual design & UX direction

- Premium corporate dark theme: deep navy backgrounds, restrained electric-blue accents, subtle cyan highlights, refined gradients, generous whitespace and confident editorial typography. Avoid playful, cheap or overly flashy visual treatments.
- Typography: Space Grotesk (headings), Inter (body). "AD" monogram logo until real assets provided.
- Interactions: interactive WhatsApp automation demo (phone mockup, 7 business types: Café, Restaurant, Hotel, Clinic, Salon, Gym, Real Estate; typing indicators, quick-reply buttons, reset), scrolling tools strip (no partnership claims), animated message-journey hero graphic (Customer Message → Automation → Lead → Sheets → Email → Owner), six-step "How We Work" timeline, FAQ accordion, industries grid, three service packages with prefilled WhatsApp CTAs.
- Mobile: responsive navigation and layouts, accessible tap targets, forms that remain usable on small screens and no sticky elements that obscure content. WhatsApp is a secondary contact option; no free-demo-first messaging.
- Accessibility/perf: reduced-motion support, keyboard-friendly nav, lazy-loaded images (WebP/AVIF), Lighthouse 90+ target.
- Site structure: home, services overview + 9 service landing pages, AI video gallery (9:16 shell, empty until real uploads), portfolio (selected capability demonstrations; clearly label demonstration work and never present it as an enterprise client case study), ReviewQR page, about/founder page, blog (8 categories, 5 original starter articles with TOC, related articles, Article structured data), contact, FAQ, final CTA, footer, Privacy/Terms, custom 404.

## Decisions, constraints & rationale

- Stack: Vite + React (not Next.js as brief preferred) — SEO handled SPA-style: per-page titles/metas, structured data (Organization, Service, Article, Breadcrumb), canonical URLs via configurable site URL variable, sitemap, robots.txt, OG tags; GA4 + Search Console hookup points.
- Backend: Supabase for enquiries (public insert, owner-only read via RLS); form failures show visible error + "send on WhatsApp instead" fallback — success only shown when truly saved. Email notification via background function optional; n8n webhook hook wired and activates when the n8n URL is supplied.
- Admin dashboard at `/admin`: one-time claim system — first account created at /admin becomes owner, then admin creation locks permanently (no public admin signup). Features: sign-in, stats, lead list with statuses (New/Contacted/Demo Scheduled/Proposal Sent/Converted/Closed), CSV export, management of portfolio/blog/video/package/testimonial/SEO/contact. Credentials live only in secure Supabase auth, never in code or memory.
- Centralized editable business info module; social links hidden until real URLs supplied; founder photo placeholder (AD monogram).
- Analytics events tracked (WhatsApp clicks, calls, email clicks, demo requests, form submissions, portfolio visits, ReviewQR demo clicks, service enquiries) — never send personal form data.
- No secrets in frontend code.
- Build verified: typecheck and production build both pass; a stale type-error report from mid-write was resolved.

## Open questions & assumptions

- Final production domain unknown — site URL kept as a single configurable setting (update in settings file and sitemap when known).
- Founder photo not yet provided — AD monogram placeholder in use.
- Admin owner account: email assumed abdularhan7416@gmail.com; owner must claim it at /admin soon via first-time setup (open claim window is a security risk until done). Password chosen by owner, never stored in memory.
- Awaiting from user: real video files, portfolio live URLs (already linked to 10 real projects), social profile URLs, n8n webhook URL; upload/placeholder points built accordingly.
- Global instructions in `.bolt/prompt` govern design quality, stack conventions (JSX, Tailwind, lucide-react, `@/` alias, no extra UI packages) and are not restated here.