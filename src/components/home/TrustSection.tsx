import { ArrowRight, ClipboardCheck, LockKeyhole, Network, Presentation, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const standards = [
  {
    icon: ClipboardCheck,
    title: "A written scope before delivery",
    body: "We document objectives, deliverables, assumptions, dependencies, owners and acceptance criteria before implementation begins.",
  },
  {
    icon: Network,
    title: "Architecture that fits your environment",
    body: "Existing platforms, data flows, permissions and integration limits are reviewed before a solution is recommended.",
  },
  {
    icon: LockKeyhole,
    title: "Responsible access and data handling",
    body: "Access is agreed by role, credentials are not requested in enquiry forms, and data destinations and responsibilities are documented for the project.",
  },
  {
    icon: ShieldCheck,
    title: "Testing and accountable handover",
    body: "Agreed scenarios are tested, known limitations are recorded, and your team receives practical documentation and a handover walkthrough.",
  },
];

export function TrustSection() {
  return (
    <section className="border-y border-white/10 bg-[#0b1425] py-20 text-white sm:py-24" aria-labelledby="delivery-standards-heading">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">Built for accountable delivery</p>
            <h2 id="delivery-standards-heading" className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Confidence comes from clarity—not inflated promises.
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/65">
              Business-critical digital work needs clear ownership, realistic dependencies and a delivery process your stakeholders can understand. We make those details part of the engagement from the start.
            </p>
            <Link to="/about" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-200 hover:text-white">
              Understand our approach <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {standards.map(({ icon: Icon, title, body }, index) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-300/20 bg-brand-400/10 text-brand-200">
                  <Icon size={19} />
                </div>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-300">Standard 0{index + 1}</p>
                <h3 className="mt-2 text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{body}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-sm font-semibold text-white">Need to assess fit before committing?</p>
            <p className="mt-1 text-sm text-white/55">Start with a structured conversation about the outcome, stakeholders and constraints.</p>
          </div>
          <Link to="/contact" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-400">
            Request a project discussion <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
