import { Link } from "react-router-dom";
import { ArrowRight, Compass, Workflow, BarChart3 } from "lucide-react";
import { useServices } from "@/lib/useServices";
import { Reveal } from "@/components/Reveal";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";

const pillars = [
  { icon: Compass, title: "Digital platforms", body: "Corporate websites, customer portals and digital experiences designed around the way your organisation serves customers." },
  { icon: Workflow, title: "Connected operations", body: "CRM, business dashboards, workflow automation and integrations that help teams work from consistent information." },
  { icon: BarChart3, title: "Growth & intelligence", body: "Search strategy, performance campaigns, customer communication and reporting tied to agreed business objectives." },
];

export default function ServicesPage() {
  const SERVICES = useServices();
  useSeo({
    title: "Digital Marketing, Retail Automation & Business Growth Services | Arhan Digital",
    description: "Digital marketing, local SEO, websites, retail and WhatsApp automation, lead generation, CRM and AI workflow services for established businesses in Hyderabad and across India.",
    path: "/services",
    jsonLd: breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Capabilities", path: "/services" }]),
  });

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow">Services built around business outcomes</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Digital growth and automation for businesses ready to move forward.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/65">
            From local retail and service businesses to hospitality groups and B2B brands, we identify where marketing, customer communication or manual operations are holding growth back—and build the right combination of services.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pillars.map(({icon: Icon,title,body},i) => (
            <Reveal key={title} delay={i*60}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-300/20 bg-brand-400/10 text-brand-200"><Icon size={21}/></div>
                <h2 className="mt-5 text-lg font-semibold text-white">{title}</h2>
                <p className="mt-2 text-sm leading-7 text-white/60">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16">
          <div className="max-w-3xl">
            <p className="eyebrow">Service capabilities</p>
            <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">Choose the solution your business actually needs.</h2>
            <p className="mt-3 text-sm leading-7 text-white/60">Explore marketing, website, customer-engagement and automation services. We can combine them into one practical growth programme.</p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
            {SERVICES.filter(service => service.slug !== "reviewqr").map((service,i) => (
              <Reveal key={service.slug} delay={(i%2)*60}>
                <Link to={"/services/"+service.slug} className="group flex h-full flex-col rounded-2xl border border-white/10 bg-navy/50 p-6 transition hover:border-brand-400/50 hover:bg-navy">
                  <span className="text-xs font-bold tracking-widest text-brand-300">CAPABILITY {service.number}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">{service.shortName}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-white/60">{service.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-200">Explore capability <ArrowRight size={16}/></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-14 rounded-2xl border border-brand-300/20 bg-brand-400/[0.06] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">Start with the business challenge</p>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold text-white">Not sure what will make the biggest difference?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60">Tell us your business type, current challenge and growth goals. We will recommend a sensible combination of services, a delivery scope and an investment range before work begins.</p>
          <Link to="/contact" className="btn-primary mt-6">Find the right solution for your business <ArrowRight size={16}/></Link>
        </div>
      </div>
    </div>
  );
}
