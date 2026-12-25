import { AutomationDemo } from "@/components/AutomationDemo";
import { Link } from "react-router-dom";
import { useCmsData } from "@/lib/useCmsData";
import { SITE_URL } from "@/lib/business";
import { Hero } from "@/components/home/Hero";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { PackagesSection } from "@/components/home/PackagesSection";
import { FaqSection, FinalCta } from "@/components/home/FaqAndCta";
import { useSeo } from "@/lib/seo";

export default function HomePage() {
  const { data } = useCmsData<{
    id?: string;
    seo_title: string;
    seo_description: string;
    social_links: { homepage?: { headline: string; intro: string } };
  }>("site_settings", []);
  const settings = data[0];
  useSeo({
    title:
      settings?.seo_title === "Arhan Digital | AI Automation & Web Design Hyderabad" ?
      "Digital Marketing Agency in Hyderabad | Arhan Digital" : settings?.seo_title ||
      "Digital Marketing Agency in Hyderabad | Arhan Digital",
    description:
      settings?.seo_description ||
      "Arhan Digital helps hotels, resorts and local businesses get enquiries through Google Ads, Meta ads, local SEO, websites and WhatsApp automation in Hyderabad.",
    path: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Arhan Digital",
      slogan: "Automate. Create. Grow.",
      url: SITE_URL,
      email: "abdularhan7416@gmail.com",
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
      <Hero copy={settings?.social_links?.homepage} />
      <section id="demo" className="container-shell grid items-center gap-8 py-14 lg:grid-cols-2">
        <div className="max-w-md">
          <p className="eyebrow">Interactive example</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">What happens after a customer says hello?</h2>
          <p className="mt-5 leading-7 text-white/80">Try “Check Availability” in the hotel example. The reply asks for dates and room count. Reception still checks availability and confirms the stay.</p>
          <p className="mt-4 text-sm text-white/70">You can switch businesses and try as many replies as you like.</p>
        </div>
        <AutomationDemo compact />
      </section>
      <Goals />
      <PortfolioPreview />
      <PackagesSection />
      <IndustriesSection />
      <section className="container-shell py-12">
        <h2 className="max-w-3xl text-3xl font-bold tracking-tight">A quick test before you hire an agency</h2>
        <p className="my-5 max-w-3xl leading-7 text-white/80">Give each agency the same test. A guest searches for a hotel near HITEC City and asks about early check-in. Can they find the policy, send their dates and reach reception on a phone? Ask the agency to show each step and explain how it counts confirmed stays separately from WhatsApp clicks.</p>
        <p className="my-5 max-w-3xl leading-7 text-white/80">When comparing a digital marketing company in Hyderabad, ask for a practical audit: which page is hard to find in Google, where mobile visitors struggle to enquire, and how you can track the enquiries you receive.</p>
        <div className="flex flex-wrap gap-5 text-brand-300 underline underline-offset-4">
          <Link to="/industries/hotels">Walk through the hotel example</Link>
          <Link to="/services/seo-digital-marketing">Request a local SEO review</Link>
          <Link to="/portfolio">Explore our work</Link>
          <Link to="/blog/choosing-digital-marketing-agency-india">Compare agency quotes</Link>
          <Link to="/digital-marketing-agency-india">India services and cost calculator</Link>
        </div>
      </section>
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </>
  );
}

function Testimonials() {
  const { data } = useCmsData<{
    id: string;
    name: string;
    role: string;
    company: string;
    quote: string;
  }>("testimonials", [], { filter: { approved: true } });
  if (!data.length) return null;
  return (
    <section className="container-shell py-16 text-white">
      <h2 className="font-display text-3xl font-bold">What clients say</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {data.map((t) => (
          <figure key={t.id} className="rounded-2xl border border-white/10 p-7">
            <blockquote className="text-lg">“{t.quote}”</blockquote>
            <figcaption className="mt-5 text-brand-300">
              {[t.name, t.role, t.company].filter(Boolean).join(" · ")}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Goals() {
  const options = [
    ["Paid advertising", "Reach people searching on Google or send guests from Instagram and Facebook ads straight to WhatsApp.", "paid-advertising"],
    ["Web design & development", "Show rooms, menus and prices on a mobile-friendly site with a clear booking or enquiry button.", "website-development"],
    ["Local SEO", "Help nearby customers find your business, check opening hours and get directions from Google.", "seo-digital-marketing"],
    ["WhatsApp automation", "Answer common questions and collect dates and guest numbers for your team to confirm.", "whatsapp-automation"],
  ];
  return (
    <section className="bg-[#FAF7F0] py-14 text-[#172135] sm:py-20">
      <div className="container-shell">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">What do you need help with?</h2>
          <Link className="font-semibold text-blue-800 underline underline-offset-4" to="/services">View all services →</Link>
        </div>
        <div className="mt-9 grid gap-x-10 sm:grid-cols-2">
          {options.map(([title, body, slug]) => (
            <Link key={slug} to={"/services/" + slug} className="group border-t border-slate-300 py-6">
              <h3 className="flex justify-between gap-2 text-xl font-bold group-hover:text-blue-800">{title}<span aria-hidden="true" className="text-blue-800">↗</span></h3>
              <p className="mt-2 max-w-md leading-relaxed text-slate-700">{body}</p>
            </Link>
          ))}
        </div>
        <Link className="mt-3 inline-block font-semibold text-blue-800 underline underline-offset-4" to="/industries/hotels">See how a hotel handles a room enquiry →</Link>
      </div>
    </section>
  );
}
