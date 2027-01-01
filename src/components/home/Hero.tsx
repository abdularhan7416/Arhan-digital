import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle, ShieldCheck, Workflow, ChartNoAxesCombined } from "lucide-react";
import { waLink } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";

const pillars = [
  { icon: ChartNoAxesCombined, title: "Acquire with intent", detail: "Digital presence, search and performance" },
  { icon: Workflow, title: "Connect the operation", detail: "CRM, data and intelligent workflows" },
  { icon: ShieldCheck, title: "Give teams clarity", detail: "Reporting, governance and handover" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pt-16">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-brand-500/10 blur-[110px]" />
        <div className="absolute -left-48 bottom-0 h-[28rem] w-[28rem] rounded-full bg-cyan-400/[0.06] blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
      </div>
      <div className="container-shell relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:py-28">
        <div>
          <p className="inline-flex items-center gap-3 rounded-full border border-brand-300/20 bg-brand-300/[0.07] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Digital growth · AI automation · Business systems
          </p>
          <h1 className="mt-7 max-w-3xl font-display text-[clamp(2.8rem,5.8vw,5.2rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-white">
            Make your digital operation work as <span className="gradient-text">one system.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/68 sm:text-lg">
            Arhan Digital helps ambitious organisations connect customer acquisition, sales operations and business workflows through considered digital experiences and practical automation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-950/30 transition hover:bg-brand-400" onClick={() => trackEvent("contact_visit", { location: "hero_strategy_call" })}>
              Discuss a business challenge <ArrowUpRight size={17} />
            </Link>
            <a href={waLink("Hello Arhan Digital, our organisation would like to discuss a digital growth and business automation project.")} target="_blank" rel="noreferrer" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.07]" onClick={() => trackEvent("whatsapp_click", { location: "hero_strategy_call" })}>
              <MessageCircle size={17} /> Speak with our team
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-white/50">
            <span>Project engagements from <strong className="text-white/85">₹50,000</strong></span>
            <span className="hidden h-1 w-1 rounded-full bg-white/30 sm:block" />
            <span>Defined scope · Milestone-led delivery</span>
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-brand-500/20 via-transparent to-cyan-300/10 blur-2xl" />
          <div className="relative rounded-2xl border border-white/12 bg-[#101b31]/95 p-5 shadow-[0_32px_90px_-38px_rgba(0,0,0,.9)] sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-300">Arhan Digital framework</p>
                <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">The connected business layer</h2>
                <p className="mt-2 max-w-sm text-xs leading-5 text-white/50">A practical architecture shaped around your teams, customers and existing systems.</p>
              </div>
              <span className="rounded-lg border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-emerald-200">Designed to connect</span>
            </div>
            <div className="mt-5 space-y-3">
              {pillars.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-400/10 text-brand-200"><Icon size={19} /></span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="mt-1 text-xs leading-5 text-white/50">{item.detail}</p>
                    </div>
                    <span className="text-[10px] font-semibold tracking-widest text-white/30">0{index + 1}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 rounded-xl border border-brand-300/15 bg-brand-400/[0.07] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-200">Built around your environment</p>
              <p className="mt-2 text-xs leading-6 text-white/65">Web platforms · CRM & dashboards · AI workflows · Search & campaigns · Customer communication · Business intelligence</p>
            </div>
            <p className="mt-4 text-center text-[10px] leading-5 text-white/35">Architecture, data access, integrations and ownership are agreed before implementation.</p>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10 bg-white/[0.025]">
        <div className="container-shell flex flex-col gap-3 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className="font-medium tracking-wide text-white/55">A partner for the systems behind business growth.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-white/70">
            <Link to="/services" className="hover:text-white">Explore capabilities ↗</Link>
            <Link to="/portfolio" className="hover:text-white">Review selected work ↗</Link>
            <Link to="/contact" className="hover:text-white">Request a proposal ↗</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
