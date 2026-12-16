import { Hero } from '@/components/home/Hero';
import { ToolsStrip } from '@/components/home/ToolsStrip';
import { ProblemSection } from '@/components/home/ProblemSection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { ReviewQrSection } from '@/components/home/ReviewQrSection';
import { PortfolioPreview } from '@/components/home/PortfolioPreview';
import { IndustriesSection } from '@/components/home/IndustriesSection';
import { ProcessSection } from '@/components/home/ProcessSection';
import { PackagesSection } from '@/components/home/PackagesSection';
import { FaqSection, FinalCta } from '@/components/home/FaqAndCta';
import { useSeo } from '@/lib/seo';

export default function HomePage() {
  useSeo({
    title: 'Arhan Digital | AI Automation & Web Design Hyderabad',
    description:
      'Explore WhatsApp automation, website development, SEO, AI videos and digital marketing services in Hyderabad. Get a free business demo from Arhan Digital.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Arhan Digital',
      slogan: 'Automate. Create. Grow.',
      url: 'https://arhandigital.com',
      email: 'abdularhan7416@gmail.com',
      telephone: '+916305276876',
      areaServed: ['IN', 'AE', 'US', 'GB'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        addressCountry: 'IN',
      },
    },
  });

  return (
    <>
      <Hero />
      <ToolsStrip />
      <ProblemSection />
      <ServicesSection />
      <section className="py-20 sm:py-28" aria-label="Experience automation">
        <div className="container-shell">
          <p className="eyebrow text-center">Interactive Demonstration</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience Automation Before You Buy
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-white/60">
            Choose your business type and see how automated customer conversations could work for your business.
          </p>
        </div>
        <div className="container-shell mt-12">
          <DemoSection />
        </div>
        <div className="container-shell mt-10 text-center">
          <p className="text-sm text-white/60">Want this automation for your business?</p>
          <a
            href={waMessageDemo()}
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp mt-4"
            onClick={() => trackEvent('whatsapp_click', { location: 'demo_section' })}
          >
            Get Your Free Demo on WhatsApp
          </a>
        </div>
      </section>
      <ReviewQrSection />
      <PortfolioPreview />
      <IndustriesSection />
      <ProcessSection />
      <PackagesSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}

import { AutomationDemo } from '@/components/AutomationDemo';
import { waLink } from '@/lib/business';
import { trackEvent } from '@/lib/analytics';

function DemoSection() {
  return <AutomationDemo />;
}

function waMessageDemo() {
  return waLink(
    "Hi Syed, I visited Arhan Digital and I'm interested in your services. Can we schedule a free 5-minute demo for my business?"
  );
}
