import { SITE_URL } from '@/lib/business';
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
      url: SITE_URL,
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
      <PortfolioPreview />
      <ServicesSection />
      <ReviewQrSection />
      <ProblemSection />
      <ToolsStrip />
      <IndustriesSection />
      <ProcessSection />
      <PackagesSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
