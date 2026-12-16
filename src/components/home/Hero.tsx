import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { waLink } from '@/lib/business';
import { trackEvent } from '@/lib/analytics';
import { AutomationDemo } from '@/components/AutomationDemo';
import { WorkflowAnimation } from '@/components/home/WorkflowAnimation';
import { Reveal } from '@/components/Reveal';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Subtle gradient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[140px]" />
        <div className="absolute top-1/3 right-0 h-[300px] w-[400px] rounded-full bg-violet-500/10 blur-[120px]" />
      </div>

      <div className="container-shell relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <p className="eyebrow">AI Automation • Digital Marketing • Web Development</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
              We Build Websites.
              <br />
              Automate Conversations.
              <br />
              <span className="gradient-text">Grow Your Business.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              From automated WhatsApp replies and intelligent email workflows to high-performing websites, SEO and
              AI-generated videos, we help businesses attract customers, save time and turn enquiries into
              opportunities.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="btn-primary"
                onClick={() => trackEvent('demo_request', { location: 'hero' })}
              >
                Get a Free 5-Minute Demo
              </Link>
              <Link to="/portfolio" className="btn-secondary" onClick={() => trackEvent('portfolio_visit', { location: 'hero' })}>
                Explore Our Work
              </Link>
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[#25D366] transition hover:bg-[#25D366]/10"
                onClick={() => trackEvent('whatsapp_click', { location: 'hero_link' })}
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="hidden lg:block">
          <WorkflowAnimation />
        </Reveal>
      </div>

      {/* Interactive demo lives right in the hero flow */}
      <div className="container-shell relative mt-20">
        <Reveal>
          <AutomationDemo />
        </Reveal>
      </div>
    </section>
  );
}
