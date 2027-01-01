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
            <p className="eyebrow">Project questions</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Before we build, let’s get the scope right.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              Discuss architecture, integrations, data ownership, delivery governance, security considerations, milestones or ongoing support for your organisation.
            </p>
            <a href={waLink("Hi Syed, I’d like to discuss a growth and automation project for our business.")}
              target="_blank" rel="noreferrer" className="btn-secondary mt-7"
              onClick={() => trackEvent('whatsapp_click', { location: 'faq' })}>
              <MessageCircle className="h-4 w-4" /> Discuss your project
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
    <section className="bg-[#0d1527] py-16 text-white sm:py-24" aria-label="Plan a project">
      <div className="container-shell text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">Start with the business requirement. Leave with a clear next step.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/65">
            Share the business challenge, current environment and intended outcome. We will review the brief and, where there is a fit, clarify discovery requirements and the appropriate proposal process.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link to="/contact" className="btn-primary !rounded-lg"
              onClick={() => trackEvent('contact_visit', { location: 'final_cta' })}>
              Request a tailored proposal <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={waLink("Hi Syed, I’d like to discuss a scoped digital growth project.")}
              target="_blank" rel="noreferrer" className="btn-secondary !rounded-lg"
              onClick={() => trackEvent('whatsapp_click', { location: 'final_cta' })}>
              <MessageCircle className="h-4 w-4" /> Message Arhan Digital
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
