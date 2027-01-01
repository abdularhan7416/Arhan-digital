import { Link } from "react-router-dom";
import { SITE_URL } from "@/lib/business";
import { Hero } from "@/components/home/Hero";
import { PackagesSection } from "@/components/home/PackagesSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { FaqSection, FinalCta } from "@/components/home/FaqAndCta";
import { TrustSection } from "@/components/home/TrustSection";
import { useSeo } from "@/lib/seo";

export default function HomePage() {
  useSeo({
    title: "Digital Growth, Marketing & Business Automation Agency in Hyderabad | Arhan Digital",
    description: "Arhan Digital helps established local businesses, retail brands and B2B organisations grow with digital marketing, SEO, websites, lead generation and AI-powered business automation in Hyderabad.",
    path: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Arhan Digital",
      slogan: "One growth partner. Every digital system.",
      url: SITE_URL,
      telephone: "+916305276876",
      areaServed: ["IN", "AE", "US", "GB"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
    },
  });

  return (
    <>
      <Hero />
      <section className="bg-[#0d1527] py-16 text-white sm:py-24">
        <div className="container-shell">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">A connected digital partner</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight sm:text-4xl">More customers. Better customer journeys. Smarter business operations.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-white/60">From retail stores, gyms and clinics to hospitality groups and B2B brands, we combine digital marketing, lead generation, websites and practical automation around the way your business wins and serves customers.</p>
          <p className="mx-auto mt-4 max-w-3xl text-center text-xs font-medium leading-6 tracking-wide text-brand-200/80">Based in Hyderabad. Working with ambitious local businesses, growing brands and established organisations across India.</p>
          <p className="mx-auto mt-3 max-w-3xl text-center text-xs leading-6 text-white/45">Explore our <Link to="/digital-marketing-agency-hyderabad" className="text-brand-200 underline underline-offset-4">digital marketing and technology services in Hyderabad</Link>.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { title: "Attract the right customers", body: "Local SEO, search campaigns, social content, paid advertising and conversion-focused websites built around your ideal customers." },
              { title: "Automate customer journeys", body: "WhatsApp and Instagram enquiries, retail customer follow-ups, appointment requests, bookings and lead routing with human handover." },
              { title: "Turn enquiries into opportunities", body: "CRM pipelines, repeat-customer campaigns, sales follow-ups and dashboards that help owners see what is working." },
            ].map((item, index) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-300">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-white/45">Data destinations, access permissions, retention, integrations and handover are documented for each project. We do not promise a platform integration until its access and API requirements are verified.</p>
        </div>
      </section>
      <ServicesSection />
      <PackagesSection />
      <IndustriesSection />
      <section className="container-shell py-16">
        <div className="grid gap-8 rounded-3xl border border-white/10 bg-navy/50 p-7 sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="eyebrow">How we work</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">A clear plan. A connected build. Measurable operations.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">We map the business outcome first, audit your existing tools and customer journey, agree on scope and milestones, then build, test and hand over a system your team can operate. Ongoing optimisation can continue under a separate retainer.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Discovery & workflow mapping", "Architecture & project roadmap", "Build, integration & QA", "Training, documentation & handover"].map((step, i) => (
              <div key={step} className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                <p className="text-xs font-bold text-brand-300">PHASE 0{i + 1}</p>
                <p className="mt-2 text-sm font-semibold text-white">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-shell pb-10 text-sm text-white/55">
        <p>Explore a few of our build examples in <Link to="/portfolio" className="text-brand-300 underline underline-offset-4">selected work</Link>, or read practical notes in our <Link to="/blog" className="text-brand-300 underline underline-offset-4">insights library</Link>.</p>
      </section>
      <TrustSection />
      <section className="container-shell py-16 sm:py-20" aria-label="Delivery governance">
        <div className="grid gap-8 rounded-3xl border border-white/10 bg-white/[0.035] p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Delivery you can evaluate</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Clear ownership. Documented scope. Practical handover.</h2>
            <p className="mt-4 text-sm leading-7 text-white/65">We make the delivery plan visible before implementation begins. You know what is included, what depends on third parties, who is responsible and how completion will be reviewed.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Defined scope", "Deliverables, exclusions, assumptions and acceptance criteria are written down."],
              ["Access and data", "Account ownership, permissions, data handling and dependencies are reviewed."],
              ["Milestone reviews", "Progress, decisions, risks and changes are discussed against agreed milestones."],
              ["Operational handover", "Documentation, knowledge transfer and support responsibilities are agreed."],
            ].map(([title, body], i) => (
              <div key={title} className="rounded-xl border border-white/10 bg-[#0c1729] p-5">
                <p className="text-xs font-semibold text-brand-300">CONTROL 0{i + 1}</p>
                <h3 className="mt-2 text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FaqSection />
      <FinalCta />
    </>
  );
}