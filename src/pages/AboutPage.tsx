import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { BUSINESS, waLink } from '@/lib/business';
import { Logo } from '@/components/Logo';
import { Reveal } from '@/components/Reveal';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';
import { trackEvent } from '@/lib/analytics';
import { WHY_US } from '@/data/content';

export default function AboutPage() {
  useSeo({
    title: 'About Arhan Digital — Founder Syed Abdul Rahman | Hyderabad',
    description:
      'Meet Syed Abdul Rahman, founder of Arhan Digital — a Hyderabad-based agency for website development, automation, SEO and AI-powered content for businesses worldwide.',
    path: '/about',
    jsonLd: [
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: BUSINESS.founder,
        jobTitle: 'Founder',
        worksFor: { '@type': 'Organization', name: 'Arhan Digital' },
      },
    ],
  });

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell">
        {/* Founder */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            {/* Editable founder photo area — AD monogram until a real photo is uploaded */}
            <div
              className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-navy to-ink"
              role="img"
              aria-label="AD monogram placeholder — founder photo area (replace with a real photograph)"
            >
              <Logo className="h-28 w-28" />
              <span className="absolute bottom-5 rounded-full border border-white/10 bg-ink/80 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-wider text-white/50">
                Founder photo — coming soon
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <p className="eyebrow">About Us</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Meet the Person Behind Arhan Digital
            </h1>
            <p className="mt-5 font-display text-lg font-semibold text-white">{BUSINESS.founder}</p>
            <p className="mt-1 text-sm text-brand-300">{BUSINESS.role}</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-white/55">
              <MapPin className="h-3.5 w-3.5" />
              {BUSINESS.location}
            </p>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-white/70">
              <p>
                Hi, I&apos;m Syed Abdul Rahman, founder of Arhan Digital. I started Arhan Digital to help businesses
                make better use of technology, simplify everyday work and build a stronger online presence.
              </p>
              <p>
                My work combines website development, digital marketing, AI-powered content creation and business
                automation. From building websites for different industries to developing my own customer feedback
                platform, ReviewQR, I focus on creating practical solutions that business owners can understand and
                use.
              </p>
              <p className="font-medium text-white">
                When you work with Arhan Digital, you communicate directly with the person building your solution.
              </p>
            </div>

            <a
              href={waLink(
                "Hi Syed, I visited Arhan Digital and I'd like to talk to you directly about my business. Can we schedule a free 5-minute demo?"
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp mt-8"
              onClick={() => trackEvent('whatsapp_click', { location: 'about_founder' })}
            >
              <MessageCircle className="h-4 w-4" />
              Talk Directly to Syed
            </a>
          </Reveal>
        </div>

        {/* Why choose us */}
        <div className="mt-24">
          <Reveal>
            <p className="eyebrow text-center">Why Choose Us</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What working with us feels like
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 60}>
                <div className="h-full rounded-2xl border border-white/10 bg-navy/50 p-6">
                  <Sparkles className="h-5 w-5 text-brand-400" />
                  <h3 className="mt-4 font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Honest work note */}
        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-navy/50 p-7 text-center">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <p className="max-w-2xl text-sm leading-relaxed text-white/65">
              We don&apos;t publish fabricated testimonials, invented statistics or fake client logos. Instead, we show
              you <Link to="/portfolio" className="font-semibold text-brand-300 underline-offset-2 hover:underline">real, working projects</Link> you
              can open and evaluate yourself — and genuine reviews will appear here as they come in.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
