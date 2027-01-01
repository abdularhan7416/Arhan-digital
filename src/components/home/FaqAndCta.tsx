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
              Ask about architecture, integrations, data ownership, delivery milestones or ongoing support.
            </p>
            <a href={waLink("Hi Syed, I’d like to discuss a growth and automation project for our business.")}
              target="_blank" rel="noreferrer" className="btn-whatsapp mt-7"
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
    <section className="bg-[#faf7f0] py-14 text-[#172135] sm:py-20" aria-label="Plan a project">
      <div className="container-shell text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">Bring us the business problem. We’ll map the system.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-700">
            Tell us where growth, customer response or internal operations are getting stuck. We’ll review your goals and prepare a scoped next step.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link to="/contact" className="btn-primary !rounded-lg !bg-[#185444]"
              onClick={() => trackEvent('contact_visit', { location: 'final_cta' })}>
              Request a strategy call <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={waLink("Hi Syed, I’d like to discuss a scoped digital growth project.")}
              target="_blank" rel="noreferrer" className="btn-secondary !rounded-lg !border-[#185444] !text-[#185444]"
              onClick={() => trackEvent('whatsapp_click', { location: 'final_cta' })}>
              <MessageCircle className="h-4 w-4" /> Message Arhan Digital
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
