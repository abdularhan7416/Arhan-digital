import { Link } from "react-router-dom";
import { MapPin, ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { Reveal } from "@/components/Reveal";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";

const phases = [
  ["01", "Understand the business", "Map your growth goals, customer journeys, internal teams, current tools and the operational bottlenecks that matter."],
  ["02", "Design the connected system", "Agree on the website, CRM, data structure, automation logic, channels, access controls and reporting architecture."],
  ["03", "Build, test and integrate", "Implement the agreed scope, connect supported platforms, test real scenarios and document exceptions and handovers."],
  ["04", "Launch and improve", "Train the people who will use the system, review the agreed metrics and plan ongoing optimisation where needed."],
];

export default function AboutPage() {
  useSeo({
    title: "About Arhan Digital | Digital Growth & Automation Partner",
    description: "Arhan Digital is a Hyderabad-based digital growth and automation partner connecting websites, CRM dashboards, SEO, performance marketing and AI workflows.",
    path: "/about",
    jsonLd: [
      breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]),
      {
        "@context": "https://schema.org",
        "@type": "Person",
        name: BUSINESS.founder,
        jobTitle: "Founder",
        worksFor: { "@type": "Organization", name: "Arhan Digital" },
      },
    ],
  });

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">About Arhan Digital</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">Digital growth, connected to how your business runs.</h1>
            <p className="mt-5 flex items-center gap-2 text-sm text-emerald-200">
              <MapPin size={16} /> Hyderabad, India · Working across markets
            </p>
            <p className="mt-6 text-lg leading-8 text-white/85">
              Arhan Digital brings digital strategy, web development, AI automation and marketing execution into one connected engagement.
            </p>
            <p className="mt-4 leading-7 text-white/70">
              We focus on the full journey: attracting demand, responding to customers, organising leads and giving managers a clearer view of what is happening. Projects are scoped around your teams, systems, permissions and business priorities—not a generic checklist.
            </p>
            <p className="mt-4 leading-7 text-white/70">
              The agency is led by {BUSINESS.founder}. We work with your marketing, sales, operations and technical contacts to agree responsibilities, implementation milestones and a practical handover.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">Discuss a business project <ArrowUpRight className="h-4 w-4" /></Link>
              <Link to="/services" className="btn-secondary">Explore our capabilities</Link>
            </div>
          </div>
          <Reveal>
            <section className="rounded-2xl bg-[#faf7f0] p-6 text-[#172135] sm:p-9">
              <h2 className="text-2xl font-bold">How an engagement works</h2>
              <ol className="mt-6 space-y-6">
                {phases.map(([number, title, body]) => (
                  <li key={number} className="flex gap-4 border-t border-black/15 pt-4">
                    <span aria-hidden="true" className="font-mono text-[#185444]">{number}</span>
                    <div>
                      <h3 className="font-bold">{title}</h3>
                      <p className="mt-1 leading-6 text-slate-700">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
