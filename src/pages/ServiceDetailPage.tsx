import { Rate } from "@/components/Rate";
import serviceSeo from "@/data/serviceSeo.json";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Wrench,
  Layers,
  HelpCircle,
} from "lucide-react";
import { useServices } from "@/lib/useServices";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL, waLink } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";

export default function ServiceDetailPage() {
  const SERVICES = useServices();
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);
  const targeted = serviceSeo[slug as keyof typeof serviceSeo];
  const isWorkflow = slug === "workflow-automation";
  const isWhatsApp = service?.slug === "whatsapp-automation";
  const [showFaqs, setShowFaqs] = useState(false);

  useEffect(() => {
    setShowFaqs(true);
  }, [slug]);

  useSeo({
    title: service
      ? targeted?.title ?? (isWorkflow ? "Marketing Automation Agency in Hyderabad | Arhan Digital" : isWhatsApp
        ? "WhatsApp Automation in Hyderabad | Arhan Digital"
        : `${service.name} in Hyderabad | Arhan Digital`)
      : "Service Not Found | Arhan Digital",
    description: targeted?.description ?? (isWorkflow ? "Connect website enquiries, WhatsApp and Google Sheets. Arhan Digital helps Hyderabad businesses assign leads and track follow-ups." : isWhatsApp
      ? "Set up WhatsApp replies and booking enquiries for Hyderabad cafés, restaurants and hotels. Try Arhan Digital’s interactive demo."
      : service?.description ?? "Arhan Digital services"),
    noIndex: !service,
    path: `/services/${slug ?? ""}`,
    jsonLd: service
      ? [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.shortName, path: `/services/${service.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            description: service.description,
            provider: {
              "@type": "Organization",
              name: "Arhan Digital",
              url: SITE_URL,
            },
            areaServed: isWhatsApp || targeted || isWorkflow ? "Hyderabad, Telangana" : ["IN", "AE", "US", "GB"],
          },
        ]
      : undefined,
  });

  if (!service) {
    return (
      <div className="container-shell pt-40 pb-24 text-center">
        <h1 className="font-display text-3xl font-bold text-white">
          Service not found
        </h1>
        <p className="mt-3 text-white/60">
          The service you are looking for does not exist.
        </p>
        <Link to="/services" className="btn-primary mt-8">
          View All Services
        </Link>
      </div>
    );
  }

  const whatsappHref = waLink(
    service.whatsappNote
      ? `Hi Syed, I visited Arhan Digital and I'm interested in ${service.whatsappNote} for my business. Could you share more details and pricing?`
      : service.whatsappKind === "automation"
        ? "Hi Syed, I'm interested in WhatsApp and Instagram automation for my business. Can you show me a free demo?"
        : service.whatsappKind === "website"
          ? "Hi Syed, I visited Arhan Digital and I'm interested in getting a professional website for my business. Could you share more details and pricing?"
          : "Hi Syed, I visited Arhan Digital and I'm interested in your services. Can we schedule a free 5-minute demo for my business?",
  );

  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="pt-28 sm:pt-36">
      {/* Hero */}
      <div className="container-shell">
        <Reveal>
          <nav aria-label="Breadcrumb" className="text-xs text-white/45">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/70">{service.shortName}</span>
          </nav>
          <p className="mt-6 text-xs font-bold text-brand-400">
            SERVICE {service.number}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {targeted?.heading ?? (isWorkflow ? "Marketing automation for Hyderabad businesses" : isWhatsApp ? "WhatsApp Automation in Hyderabad" : service.name)}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
            {service.longDescription}
            {isWorkflow && " For example, a hotel can send a room enquiry from its website to Google Sheets, alert reception and mark the request as confirmed only after staff check availability."}
          </p>
          <Rate slug={service.slug} detail />
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
              onClick={() =>
                trackEvent("service_enquiry", {
                  service: service.slug,
                  channel: "whatsapp",
                })
              }
            >
              <MessageCircle className="h-4 w-4" />
              {service.cta}
            </a>
            <Link to={slug === "paid-advertising" ? "/contact?service=paid-advertising" : "/contact"} className="btn-secondary">
              Request a Quote
            </Link>
          </div>
        </Reveal>
      </div>

      {targeted && (
        <section className="container-shell mt-16">
          <div className="rounded-2xl border border-white/10 bg-navy/50 p-7">
            <h2 className="font-display text-2xl font-bold text-white">{targeted.localHeading}</h2>
            {targeted.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-3xl leading-relaxed text-white/75">{paragraph}</p>
            ))}
            <div className="mt-6 flex flex-wrap gap-4">
              {targeted.links.map(([href, label]) => (
                <Link key={href} to={href} className="text-brand-300 underline underline-offset-4">{label}</Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {isWhatsApp && (
        <section className="container-shell mt-16" aria-labelledby="hospitality-title">
          <div className="rounded-2xl border border-white/10 bg-navy/50 p-7">
            <h2 id="hospitality-title" className="font-display text-2xl font-bold text-white">
              WhatsApp booking enquiries for cafés, restaurants and hotels
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-white/70">
              For a café or restaurant, WhatsApp can share your menu and opening hours,
              then ask for the party size and preferred time. For a hotel, it can collect
              check-in and check-out dates and the number of guests. Your team confirms
              availability and pricing before any booking is made.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/blog/whatsapp-automation-restaurants" className="btn-secondary">Read the restaurant WhatsApp automation guide</Link>
              <Link to="/blog/hyderabad-restaurant-local-seo-whatsapp-bookings" className="text-brand-300 underline underline-offset-4">Read the restaurant local SEO and WhatsApp guide</Link>
            </div>
          </div>
        </section>
      )}

      {/* Benefits */}
      <div className="container-shell mt-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Benefits for your business
            </h2>
            <ul className="mt-6 space-y-3.5">
              {service.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/70"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 h-5 w-5 shrink-0 text-brand-400" />
                  {benefit}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Who is this for?
            </h2>
            <ul className="mt-6 space-y-3.5">
              {service.useCases.map((useCase) => (
                <li
                  key={useCase}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/70"
                >
                  <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                  {useCase}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* Features + deliverables */}
      <div className="container-shell mt-20 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-2xl border border-white/10 bg-navy/50 p-7">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-white">
              <Layers className="h-5 w-5 text-brand-400" />
              What&apos;s included
            </h2>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white/70"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="h-full rounded-2xl border border-white/10 bg-navy/50 p-7">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-white">
              <CheckCircle2 className="h-5 w-5 text-brand-400" />
              Deliverables
            </h2>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-white/70"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                  {deliverable}
                </li>
              ))}
            </ul>
            <h2 className="mt-8 flex items-center gap-2 font-display text-xl font-bold text-white">
              <Wrench className="h-5 w-5 text-brand-400" />
              Tools we use
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-white/65"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* FAQs */}
      <div className="container-shell mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white sm:text-3xl">
            <HelpCircle className="h-6 w-6 text-brand-400" />
            Common questions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/60">
            Pricing and timelines depend on your requirements; third-party
            platform fees may apply and are always explained upfront.
          </p>
        </Reveal>
        <Reveal delay={80}>
          {showFaqs && <FaqAccordion faqs={service.faqs} />}
        </Reveal>
      </div>

      {/* Related services */}
      <div className="container-shell mt-20 pb-24">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-white">
            Related services
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                className="group rounded-2xl border border-white/10 bg-navy/50 p-5 transition hover:border-brand-400/50"
              >
                <p className="text-sm font-semibold text-white">
                  {other.shortName}
                </p>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/55">
                  {other.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-300 transition group-hover:gap-2">
                  Learn More <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
