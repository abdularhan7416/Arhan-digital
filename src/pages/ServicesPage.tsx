import { Rate } from "@/components/Rate";
import { terms } from "@/data/pricing";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useServices } from "@/lib/useServices";
import { Reveal } from "@/components/Reveal";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";

export default function ServicesPage() {
  const SERVICES = useServices();
  useSeo({
    title: "Digital Marketing Services in Hyderabad | Arhan Digital",
    description:
      "Google Ads, Meta ads, WhatsApp and Instagram automation, website development, SEO, digital marketing, AI video creation, workflow automation and ReviewQR — explore all Arhan Digital services.",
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
            Digital marketing and automation pricing
          </h1>
          <p className="mt-4 max-w-xl leading-7 text-white/80">Choose a service to see the scope and starting price. For a website with automation, <a href="/#pricing" className="text-emerald-200 underline underline-offset-4">compare packages</a>.</p>
          <details className="mt-4 max-w-2xl">
            <summary className="cursor-pointer py-3 font-semibold text-emerald-200">Payment terms and extra costs</summary>
          <p className="mt-2 text-base leading-relaxed text-white/80">
            {terms}
          </p>
          <p className="mt-4 max-w-2xl text-sm text-white/80">Automation setup is a one-time charge. Optional support is ₹1,999/month per channel for monitoring and minor edits. One AI video includes up to 30 seconds and one revision.</p>
          </details>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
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
                <Rate slug={service.slug} />
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/60">
                  {service.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 transition group-hover:gap-2.5">
                  View service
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
