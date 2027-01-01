import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Layers3, Network } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PACKAGES } from "@/data/content";

const engagementIcons = [Layers3, Network, ShieldCheck];
const labels = ["Digital Foundation", "Connected Growth", "Enterprise Transformation"];
const summaries = [
  "Align your corporate digital presence, customer journeys and measurement foundations.",
  "Connect acquisition, sales operations, customer communication and management visibility.",
  "Coordinate digital platforms, data, workflows and reporting across teams or business units.",
];

export function PackagesSection() {
  return (
    <section id="engagements" className="bg-[#0a1120] py-16 text-white sm:py-24" aria-label="Engagement models">
      <div className="container-shell">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">How we engage</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Engagement models for defined business outcomes.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-white/60">
            These are planning frameworks, not fixed packages or claims of previous enterprise engagements. We define the scope, delivery model, dependencies, team responsibilities and acceptance criteria around your organisation’s requirements.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pkg, i) => {
            const Icon = engagementIcons[i] ?? Layers3;
            return (
              <Reveal key={pkg.id} delay={i * 70}>
                <article className={`flex h-full flex-col rounded-2xl border p-6 sm:p-7 ${i === 2 ? "border-brand-400/45 bg-gradient-to-b from-brand-500/15 to-[#111c31]" : "border-white/10 bg-white/[0.035]"}`}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-300/20 bg-brand-400/10 text-brand-200"><Icon size={21} /></div>
                  <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-300">Engagement 0{i + 1}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold">{labels[i] ?? pkg.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/60">{summaries[i]}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {pkg.features.slice(0, 5).map(feature => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-white/75">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand-300/60 hover:bg-brand-400/10">
                    Request a scoped discussion <ArrowRight size={16} />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-white/45">
          Every engagement is subject to discovery, capability and resource validation. Deliverables, contributors, integrations, timelines, support, fees and third-party costs are stated in a written proposal before work is authorised.
        </p>
      </div>
    </section>
  );
}
