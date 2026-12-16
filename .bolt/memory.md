# Project memory

## Product intent & audience

- **Arhan Digital**: agency website for Syed (founder, Hyderabad, India) selling WhatsApp/Instagram automation, web development, SEO, AI videos, digital marketing; flagship product **ReviewQR** (QR feedback system with live demo links).
- Audience: small/local business owners (cafés, restaurants, hotels, clinics, salons, gyms, real estate) in Hyderabad/India plus international clients; goal visitor outcome: "understand the agency, see real work, easily book a free 5-minute demo."
- Core conversion channel: WhatsApp (+91 63052 76876) with prefilled, URL-encoded messages — global default plus per-service and per-package variants.
- Contact: +91 63052 76876, abdularhan7416@gmail.com, Hyderabad, India. Tagline: "Automate. Create. Grow."

## Brand personality & voice

- Honest, no-fabrication policy: no fake testimonials, client logos, achievements, stats, ratings, reviews, or invented office address; sample data in demos must be labelled as sample.
- Premium but credible; business-outcome-focused copy ("How Many Customers Are You Missing Every Day?").

## Visual design & UX direction

- Dark theme: deep black/navy backgrounds, electric blue→purple gradient accents, glass cards, subtle gradients, smooth scrolling.
- Typography: Space Grotesk (headings), Inter (body). "AD" monogram logo until real assets provided.
- Interactions: interactive WhatsApp automation demo (phone mockup, 7 business types, typing indicators, quick-reply buttons, reset), scrolling tools strip (no partnership claims), six-step "How We Work" timeline, FAQ accordion, industries grid, three service packages with prefilled WhatsApp CTAs.
- Mobile: compact sticky bottom bar (WhatsApp / Call Now / Free Demo) that must not cover content; floating WhatsApp button on all pages.
- Accessibility/perf: reduced-motion support, keyboard-friendly nav, lazy-loaded images (WebP/AVIF), Lighthouse 90+ target.
- Site structure: home, services overview + 9 service landing pages, AI video gallery (9:16 shell, empty until real uploads), portfolio (10 real projects, filters: Websites/Automation/SaaS/Creative), ReviewQR page, blog (8 categories, 5 original starter articles), contact, FAQ, final CTA, footer, Privacy/Terms, custom 404.

## Decisions, constraints & rationale

- Stack: Vite + React (not Next.js as brief preferred) — SEO handled SPA-style: per-page titles/metas, structured data (Organization, Service, Article, Breadcrumb), canonical URLs via configurable site URL variable, sitemap, robots.txt, OG tags; GA4 + Search Console hookup points.
- Backend: Supabase for enquiries (public insert, owner-only read via RLS); email notification via background function optional; WhatsApp fallback for form submissions.
- Admin dashboard at `/admin`: email/password auth, no public admin signup, lead statuses (New/Contacted/Demo Scheduled/Proposal Sent/Converted/Closed), CSV export, portfolio/blog/video/package/testimonial/SEO/contact management.
- Centralized editable business info module; social links hidden until real URLs supplied; founder photo placeholder (AD monogram).
- Analytics events tracked (WhatsApp clicks, calls, email clicks, demo requests, form submissions, portfolio visits, ReviewQR demo clicks, service enquiries) — never send personal form data.
- No secrets in frontend code; keep auth credentials in secure storage only (no credentials stored in memory).

## Open questions & assumptions

- Final production domain unknown — site URL kept as a single configurable setting.
- Founder photo not yet provided — AD monogram placeholder in use.
- Admin account email (abdularhan7416@gmail.com) assumed; password set by owner at first sign-in.
- Assumed user will supply real video files, portfolio live URLs, and social profile URLs later; upload/placeholder points built accordingly.
- Global instructions in `.bolt/prompt` govern design quality, stack conventions (JSX, Tailwind, lucide-react, `@/` alias, no extra UI packages) and are not restated here.