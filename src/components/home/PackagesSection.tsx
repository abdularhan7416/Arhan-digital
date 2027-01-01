import { packages as fees, inr, terms } from "@/data/pricing";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PACKAGES } from "@/data/content";
import { waLink } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";

export function PackagesSection() {
  return (
    <section id="pricing" className="bg-[#faf7f0] py-14 text-[#172135] sm:py-22" aria-label="Growth engagement packages">
      <div className="container-shell">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Engagements & investment</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center font-display text-3xl font-bold tracking-tight text-[#101522] sm:text-4xl">
            Serious growth needs connected systems.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-[#101522]/65">
            Choose a starting engagement. We tailor the exact architecture, integrations and delivery plan to your team, workflows and growth goals.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 70}>
              <div className={"flex h-full flex-col rounded-2xl border p-5 sm:p-7 " + (pkg.featured ? "border-[#185444] bg-[#143e35] text-white shadow-xl shadow-emerald-950/15" : "border-[#101522]/12 bg-white text-[#101522]")}>
                {pkg.featured && (
                  <span className="mb-3 w-fit rounded-md bg-emerald-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-950">
                    Recommended for scaling teams
                  </span>
                )}
                <p className={"text-[10px] font-bold uppercase tracking-[0.18em] " + (pkg.featured ? "text-emerald-200" : "text-brand-700")}>0{i + 1} · Fixed-scope engagement</p>
                <h3 className="mt-3 font-display text-xl font-bold">{pkg.name}</h3>
                <p className="mt-4 text-3xl font-bold tracking-tight">{fees[pkg.name] ? inr(fees[pkg.name] * 100) : "Custom proposal"}</p>
                <p className={"mt-1 text-xs " + (pkg.featured ? "text-white/65" : "text-[#101522]/55")}>one-time implementation starting fee</p>
                <p className={"mt-4 text-sm leading-6 " + (pkg.featured ? "text-white/80" : "text-[#101522]/65")}>{pkg.ideal}</p>
                <ul className="mt-5 flex-1 space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-5">
                      <span className={"mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full " + (pkg.featured ? "bg-emerald-200" : "bg-brand-500")} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink("Hi Syed, please share a tailored scope and proposal for the " + pkg.name + " engagement.")}
                  target="_blank"
                  rel="noreferrer"
                  className={"mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition " + (pkg.featured ? "bg-emerald-100 text-emerald-950 hover:bg-white" : "border border-[#101522]/15 bg-white text-[#101522] hover:border-[#101522]/35")}
                  onClick={() => trackEvent("whatsapp_click", { location: "package", package: pkg.id })}
                >
                  <MessageCircle className="h-4 w-4" /> Discuss this engagement
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-9 rounded-2xl border border-[#101522]/10 bg-white/70 p-5 text-center sm:p-7">
          <p className="font-semibold">Need a larger or multi-division rollout?</p>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-6 text-[#101522]/65">We also scope custom enterprise programmes above ₹3,00,000. Ongoing SEO, publishing, campaign management, ad spend, hosting and third-party platform/API fees are priced transparently outside the implementation fee.</p>
          <p className="mx-auto mt-3 max-w-3xl text-xs leading-5 text-[#101522]/55">{terms}</p>
          <Link className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-800 underline underline-offset-4" to="/contact">Request a tailored proposal <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}