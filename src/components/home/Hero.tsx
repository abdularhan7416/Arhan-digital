import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, Workflow, ChartNoAxesCombined, Layers3 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const pillars = [
  { icon: Layers3, title: "Qualified demand", detail: "Corporate platforms and customer journeys" },
  { icon: Workflow, title: "Connected customer operations", detail: "CRM, data and connected workflows" },
  { icon: ChartNoAxesCombined, title: "Operational visibility", detail: "Search, campaigns and performance visibility" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-16">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -right-40 top-0 h-[38rem] w-[38rem] rounded-full bg-brand-500/[0.13] blur-[120px]" />
        <div className="absolute -left-48 bottom-0 h-[30rem] w-[30rem] rounded-full bg-cyan-400/[0.07] blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.055]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-shell relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.08fr_.92fr] lg:gap-16 lg:py-28">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-3 rounded-full border border-brand-300/20 bg-brand-300/[0.07] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-200 sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,.8)]" />
            Digital platforms · AI automation · B2B growth
          </p>
          <h1 className="mt-7 max-w-3xl font-display text-[clamp(2.75rem,5.8vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-white">
            Make your digital platforms, customer journeys and operations work as one.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
            Arhan Digital helps established organisations plan and deliver corporate digital experiences, connected business systems and practical automation. We focus on organisations managing multiple teams, locations, customer journeys or business systems, with scope and responsibilities agreed before delivery.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-950/30 transition hover:-translate-y-0.5 hover:bg-brand-400" onClick={() => trackEvent("contact_visit", { location: "hero_strategy_call" })}>
              Discuss a project <ArrowUpRight size={17} />
            </Link>
            <Link to="/services" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.07]">
              Explore our capabilities
            </Link>
          </div>
          <div className="mt-9 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <div>
                <p className="text-xs font-semibold text-white/85">Clear project governance</p>
                <p className="mt-1 text-xs leading-5 text-white/45">Defined scope, owners and milestones.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Workflow className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <div>
                <p className="text-xs font-semibold text-white/85">Designed to work together</p>
                <p className="mt-1 text-xs leading-5 text-white/45">Platforms, teams and workflows connected.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative min-w-0 lg:pl-3">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand-500/20 via-transparent to-cyan-300/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#101b31]/95 p-5 shadow-[0_32px_90px_-38px_rgba(0,0,0,.9)] sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-300">How we work</p>
                <h2 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">A connected digital operating model</h2>
                <p className="mt-2 max-w-sm text-xs leading-5 text-white/50">A coordinated approach to platforms, workflows and growth—planned around your organisation.</p>
              </div>
              <span className="rounded-lg border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-emerald-200">Discovery-led</span>
            </div>

            <div className="mt-5 space-y-3">
              {pillars.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-brand-300/30 hover:bg-white/[0.055]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-300/15 bg-brand-400/10 text-brand-200"><Icon size={19} /></span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="mt-1 text-xs leading-5 text-white/50">{item.detail}</p>
                    </div>
                    <span className="text-[10px] font-semibold tracking-widest text-white/30">0{index + 1}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-brand-300/15 bg-gradient-to-br from-brand-400/[0.11] to-cyan-300/[0.04] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-200">From first interaction to management insight</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-medium text-white/70 sm:text-xs">
                <span className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-2">Customer</span>
                <span className="text-brand-300">→</span>
                <span className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-2">Digital platform</span>
                <span className="text-brand-300">→</span>
                <span className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-2">Business systems</span>
                <span className="text-brand-300">→</span>
                <span className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-2">Insight</span>
              </div>
            </div>
            <p className="mt-4 text-center text-[10px] leading-5 text-white/35">Architecture, access, integrations and ownership are agreed before implementation.</p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-white/[0.025]">
        <div className="container-shell flex flex-col gap-3 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className="font-medium tracking-wide text-white/55">Digital platforms, connected operations and measurable growth—planned around your organisation.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-white/70">
            <Link to="/services" className="hover:text-white">Capabilities ↗</Link>
            <Link to="/portfolio" className="hover:text-white">Selected work ↗</Link>
            <Link to="/contact" className="hover:text-white">Request a proposal ↗</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
