import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";

export function Hero() {
  return (
    <section className="pt-16">
      <div className="bg-[#faf7f0] text-[#172135]">
        <div className="container-shell grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
          <div>
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#235247]">
              <span className="h-px w-7 bg-current" />
              Digital growth & automation partner
            </p>
            <h1 className="mt-5 max-w-2xl text-[clamp(2.6rem,5.1vw,4.55rem)] font-bold leading-[1.03] tracking-[-0.055em]">
              One growth partner.
              <br />
              <em className="font-serif font-normal tracking-[-0.04em] text-[#206452]">Every digital system.</em>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              We design and connect the systems behind ambitious businesses: high-performing websites, custom CRM dashboards, AI-powered workflows, technical and content-led SEO, performance campaigns, customer messaging and branded creative production.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#185444] px-5 text-sm font-semibold text-white hover:bg-[#113e33] max-sm:w-full"
                onClick={() => trackEvent("contact_visit", { location: "hero_strategy_call" })}
              >
                Build my growth roadmap <ArrowUpRight size={17} />
              </Link>
              <a
                href={waLink("Hi Syed, I’d like to discuss a digital growth, CRM and automation project for our business.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#185444]/25 px-5 text-sm font-semibold text-[#185444] hover:bg-[#185444]/5 max-sm:w-full"
                onClick={() => trackEvent("whatsapp_click", { location: "hero_strategy_call" })}
              >
                <MessageCircle size={17} /> Talk to our team
              </a>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">
              Project engagements from <strong>₹50,000</strong> · Built around your goals, teams and existing tools.
            </p>
          </div>

          <div className="relative min-w-0">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#83b6a2]/35 via-transparent to-[#8c9fea]/25 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101b31] p-5 text-white shadow-[0_28px_70px_-32px_#162b4d99] sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300">Arhan Digital</p>
                  <h2 className="mt-1 text-lg font-semibold sm:text-xl">Connected Growth System</h2>
                </div>
                <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-200">Designed to work together</span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-sky-300/20 bg-sky-300/[0.07] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">01 · Attract</p>
                  <h3 className="mt-2 font-semibold">Demand generation</h3>
                  <p className="mt-2 text-xs leading-5 text-white/65">Website · SEO · Google & Meta Ads</p>
                </div>
                <div className="rounded-2xl border border-violet-300/20 bg-violet-300/[0.07] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-violet-200">02 · Convert</p>
                  <h3 className="mt-2 font-semibold">Customer engagement</h3>
                  <p className="mt-2 text-xs leading-5 text-white/65">WhatsApp · Gmail · Instagram · AI replies</p>
                </div>
                <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/[0.07] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-200">03 · Operate</p>
                  <h3 className="mt-2 font-semibold">CRM & data layer</h3>
                  <p className="mt-2 text-xs leading-5 text-white/65">Custom CRM · Google Sheets · Secure database</p>
                </div>
                <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.07] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-amber-200">04 · Improve</p>
                  <h3 className="mt-2 font-semibold">Creative & intelligence</h3>
                  <p className="mt-2 text-xs leading-5 text-white/65">AI video · Canva design · Analytics dashboards</p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-white/45">Connected delivery stack</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Next.js", "Supabase", "n8n", "Make.com", "Zapier", "Pabbly", "Google Workspace", "Canva", "Google Flow"].map((tool) => (
                    <span key={tool} className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-medium text-white/75">{tool}</span>
                  ))}
                </div>
              </div>
              <p className="mt-4 text-center text-xs leading-5 text-white/45">One joined-up operating layer. Access, permissions and data handover are agreed with your team.</p>
            </div>
          </div>
        </div>
        <div className="container-shell flex flex-wrap justify-between gap-3 border-t border-black/15 py-6 text-sm font-semibold">
          <Link to="/services" className="hover:underline">Explore all capabilities ↗</Link>
          <Link to="/contact" className="hover:underline">Request a tailored proposal ↓</Link>
        </div>
      </div>
    </section>
  );
}