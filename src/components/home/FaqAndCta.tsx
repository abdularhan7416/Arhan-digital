import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { FAQS } from '@/data/faqs';
import { FaqAccordion } from '@/components/FaqAccordion';
import { Reveal } from '@/components/Reveal';
import { waLink } from '@/lib/business';
import { trackEvent } from '@/lib/analytics';

export function FaqSection() {
  return (
    <section className="py-20 sm:py-28" aria-label="Frequently asked questions">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              Pricing and timelines depend on project requirements, and third-party subscriptions or platform fees may
              apply — we always explain these upfront. Can&apos;t find your answer? Message us directly.
            </p>
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp mt-7"
              onClick={() => trackEvent('whatsapp_click', { location: 'faq' })}
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <FaqAccordion faqs={FAQS} />
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32" aria-label="Get started">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/25 blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 h-[200px] w-[300px] rounded-full bg-violet-500/20 blur-[100px]" />
      </div>
      <div className="container-shell relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to Make Your Business <span className="gradient-text">Work Smarter?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65">
            Let&apos;s explore how a better website, smarter automation and creative digital marketing can support
            your business.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="btn-primary"
              onClick={() => trackEvent('demo_request', { location: 'final_cta' })}
            >
              Get a Free 5-Minute Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
              onClick={() => trackEvent('whatsapp_click', { location: 'final_cta' })}
            >
              <MessageCircle className="h-4 w-4" />
              Chat With Syed on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
