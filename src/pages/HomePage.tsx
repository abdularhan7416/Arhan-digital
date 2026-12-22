import { useCmsData } from "@/lib/useCmsData";
import { SITE_URL } from "@/lib/business";
import { Hero } from "@/components/home/Hero";
import { ToolsStrip } from "@/components/home/ToolsStrip";
import { ProblemSection } from "@/components/home/ProblemSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ReviewQrSection } from "@/components/home/ReviewQrSection";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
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
      "Arhan Digital helps small businesses in Hyderabad and across India get enquiries with local SEO, web design and WhatsApp automation. Try a free demo.",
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
      <Goals />
      <PortfolioPreview />
      <ServicesSection />
      <ReviewQrSection />
      <ProblemSection />
      <ToolsStrip />
      <IndustriesSection />
      <ProcessSection />
      <PackagesSection />
      <aside className="container-shell py-8 text-white/80">
        Comparing quotes?{" "}
        <a className="text-brand-300 underline underline-offset-4" href="/blog/choosing-digital-marketing-agency-india">
          How to choose a digital marketing agency in India
        </a>
      </aside>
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
    [
      "01",
      "Get found locally",
      "Give people searching nearby a fast website with your services, location and a direct way to enquire.",
      "Website development",
      "website-development",
    ],
    [
      "02",
      "Reply while you’re busy",
      "Let guests check timings, browse a menu or request a booking on WhatsApp. Your team confirms the details.",
      "WhatsApp automation",
      "whatsapp-automation",
    ],
    [
      "03",
      "Show what you offer",
      "Turn a product launch, room tour or seasonal offer into a short video with captions and a clear invitation.",
      "AI video creation",
      "ai-video-creation",
    ],
  ];
  return (
    <section className="container-shell py-14">
      <p className="eyebrow">Digital marketing and automation services</p>
      <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
        How can we help your business?
      </h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {options.map(([n, title, body, action, link]) => (
          <a
            key={n}
            href={"/services/" + link}
            className="flex flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/10 to-transparent p-7 transition hover:border-indigo-400"
          >
            <span className="text-sm text-indigo-300">{n}</span>
            <h3 className="mt-6 text-xl font-semibold">{title}</h3>
            <p className="mb-7 mt-3 flex-1 leading-relaxed text-white/70">
              {body}
            </p>
            <span className="text-sm font-semibold text-indigo-200">
              {action} ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
