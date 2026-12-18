import { useCmsData } from '@/lib/useCmsData';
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
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </>
  );
}

function Testimonials(){
  const {data} = useCmsData<{id:string;name:string;role:string;company:string;quote:string}>('testimonials',[],{filter:{approved:true}});
  if (!data.length) return null;
  return <section className="container-shell py-16 text-white"><h2 className="font-display text-3xl font-bold">What clients say</h2>
    <div className="mt-8 grid gap-5 md:grid-cols-2">{data.map(t=><figure key={t.id} className="rounded-2xl border border-white/10 p-7">
      <blockquote className="text-lg">“{t.quote}”</blockquote><figcaption className="mt-5 text-brand-300">{[t.name,t.role,t.company].filter(Boolean).join(' · ')}</figcaption>
    </figure>)}</div></section>
}
