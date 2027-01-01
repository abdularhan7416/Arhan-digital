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
    description: "Learn how Arhan Digital scopes, designs, integrates and hands over corporate digital platforms, CRM systems and workflow automation for established organisations.",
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
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">A considered digital partner for complex business challenges.</h1>
            <p className="mt-5 flex items-center gap-2 text-sm text-emerald-200">
              <MapPin size={16} /> Hyderabad, India · Working across markets
            </p>
            <p className="mt-6 text-lg leading-8 text-white/85">
              Arhan Digital brings digital platforms, business automation and growth execution together in a coordinated engagement for organisations with ambitious operating and commercial goals.
            </p>
            <p className="mt-4 leading-7 text-white/70">
              Our work spans customer-facing digital experiences, internal business systems, connected workflows and measurable acquisition programmes. We begin with your operating reality—stakeholders, existing platforms, data permissions and business priorities—then agree a delivery plan that is practical, secure and clear.
            </p>
            <p className="mt-4 leading-7 text-white/70">
              Led by {BUSINESS.founder}, Arhan Digital works directly with the people responsible for marketing, sales, operations and technology. Responsibilities, implementation milestones, acceptance criteria and handover are agreed before delivery begins.
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">How the engagement is led</p>
              <h2 className="mt-3 text-lg font-semibold text-white">Direct senior-level ownership, with scope agreed before delivery.</h2>
              <p className="mt-2 text-sm leading-7 text-white/65">Arhan Digital is a founder-led practice. You work directly with the project lead for discovery, scope, implementation coordination and handover. Where a requirement needs specialist capacity, the delivery plan identifies the relevant contributors and responsibilities before work begins.</p>
              <p className="mt-3 text-xs leading-6 text-white/45">We do not imply a large in-house team or claim enterprise delivery experience that has not been evidenced. References, demonstrations and any project outcomes are identified accurately.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">Discuss a business project <ArrowUpRight className="h-4 w-4" /></Link>
              <Link to="/services" className="btn-secondary">Explore our capabilities</Link>
            </div>
          </div>
          <Reveal>
            <section className="rounded-2xl bg-[#faf7f0] p-6 text-[#172135] sm:p-9">
              <h2 className="text-2xl font-bold">A disciplined delivery approach</h2>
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
        <section className="mt-20 border-t border-white/10 pt-14" aria-labelledby="engagement-principles">
          <p className="eyebrow">Working principles</p>
          <h2 id="engagement-principles" className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            The details that make a project dependable.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
            Corporate projects involve more than a build. Stakeholders need to understand what is included, what depends on third parties and how the finished work will be operated.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ["Defined deliverables", "A written scope sets out outputs, assumptions, exclusions, dependencies and acceptance criteria."],
              ["Clear ownership", "Project contacts, decision-makers, platform owners and approval responsibilities are identified before implementation."],
              ["Integration discipline", "Existing systems, available APIs, data access and failure paths are reviewed before integrations are committed to."],
              ["Practical handover", "Documentation, agreed test results, access ownership and team walkthroughs form part of the delivery plan."],
            ].map(([title, body], index) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">Principle 0{index + 1}</p>
                <h3 className="mt-3 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/60">{body}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-brand-300/20 bg-brand-400/[0.06] p-6 sm:flex sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">Have a multi-team or multi-system requirement?</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">Share the context and we can establish whether the requirement is a fit.</p>
            </div>
            <Link to="/contact" className="btn-primary mt-5 shrink-0 sm:mt-0">Request a discussion <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </div>
    </div>
  );
}
