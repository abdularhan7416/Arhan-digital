import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useServices } from "@/lib/useServices";
import { Reveal } from "@/components/Reveal";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";
import { terms } from "@/data/pricing";

export default function ServicesPage() {
  const SERVICES = useServices();
  useSeo({
    title: "Digital Growth, CRM & AI Automation Services | Arhan Digital",
    description: "Explore websites, custom CRM dashboards, AI workflow automation, WhatsApp and email systems, technical SEO, performance marketing and creative production.",
    path: "/services",
    jsonLd: breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]),
  });

  return (
    <div className="pt-28 pb-20 sm:pt-36">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow">Our capabilities</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Strategy, technology and execution under one roof.
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-white/70">
            Combine the services your business needs into one connected programme—from acquisition and customer communication to CRM, data and operations.
          </p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-navy/50 p-5">
            <p className="font-semibold text-white">Project engagements start at ₹50,000.</p>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-white/65">{terms}</p>
            <Link to="/#pricing" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-200 underline underline-offset-4">Compare growth engagements <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {SERVICES.filter((service) => service.slug !== "reviewqr").map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 60}>
              <Link to={"/services/" + service.slug}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-navy/50 p-6 transition duration-300 hover:border-brand-400/50 hover:bg-navy">
                <span className="text-xs font-bold text-brand-400">CAPABILITY {service.number}</span>
                <h2 className="mt-3 font-display text-lg font-semibold text-white">{service.shortName}</h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/60">{service.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 transition group-hover:gap-2.5">
                  Explore scope <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-sm text-white/50">ReviewQR remains available as a separate product. <Link className="text-brand-300 underline" to="/services/reviewqr">Explore ReviewQR</Link>.</p>
      </div>
    </div>
  );
}