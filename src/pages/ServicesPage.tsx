import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useServices } from "@/lib/useServices";
import { Reveal } from "@/components/Reveal";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";

export default function ServicesPage() {
  const SERVICES = useServices();
  useSeo({
    title: "Services | Arhan Digital — Automation, Websites, SEO & AI Videos",
    description:
      "WhatsApp and Instagram automation, website development, SEO, digital marketing, AI video creation, workflow automation and ReviewQR — explore all Arhan Digital services.",
    path: "/services",
    jsonLd: breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
  });

  return (
    <div className="pt-28 pb-20 sm:pt-36">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow">Our Services</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Practical digital services, delivered by the person who builds them
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65">
            Every service below solves a specific business problem — missed
            enquiries, slow websites, invisible search presence, repetitive
            work. Choose one service or combine several.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 60}>
              <Link
                to={`/services/${service.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-navy/50 p-6 transition duration-300 hover:border-brand-400/50 hover:bg-navy"
              >
                <span className="text-xs font-bold text-brand-400">
                  SERVICE {service.number}
                </span>
                <h2 className="mt-3 font-display text-lg font-semibold text-white">
                  {service.shortName}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/60">
                  {service.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 transition group-hover:gap-2.5">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
