import { Link } from 'react-router-dom';
import { MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS, waLink } from '@/lib/business';
import { Reveal } from '@/components/Reveal';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';
import { trackEvent } from '@/lib/analytics';

const steps = [
  ['01', 'Pick a real enquiry', 'Bring a question customers ask often. For a hotel, that might be “Can I check in at 6 am?”'],
  ['02', 'Walk through the reply', 'We’ll look at what the guest sees on a phone, which details reception needs and where a person takes over.'],
  ['03', 'Check the quote', 'Before you decide, compare the setup cost, optional support and any separate platform fees.'],
];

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
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">About Arhan Digital</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Hi, I’m {BUSINESS.founder}.</h1>
            <p className="mt-5 flex items-center gap-2 text-sm text-emerald-200">
              <MapPin size={16} /> Founder · {BUSINESS.location}
            </p>
            <p className="mt-6 text-lg leading-8 text-white/85">
              I build websites and WhatsApp flows for local businesses. When you ask for a demo, you speak directly with me.
            </p>
            <p className="mt-4 leading-7 text-white/75">
              I like to start with the moment a customer needs an answer. Can they find a price, check a booking policy and reach the right person without repeating themselves?
            </p>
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
          </div>
          <Reveal>
            <section className="rounded-2xl bg-[#faf7f0] p-6 text-[#172135] sm:p-9">
              <h2 className="text-2xl font-bold">What to expect in a demo</h2>
              <ol className="mt-6 space-y-6">
                {steps.map(([number,title,body]) => (
                  <li key={number} className="flex gap-4 border-t border-black/15 pt-4">
                    <span aria-hidden="true" className="font-mono text-[#185444]">{number}</span>
                    <div>
                      <h3 className="font-bold">{title}</h3>
                      <p className="mt-1 leading-6 text-slate-700">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-7 flex flex-wrap gap-5 font-semibold text-[#185444] underline underline-offset-4">
                <Link to="/portfolio">See sample work</Link>
                <Link to="/services">Check prices</Link>
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
