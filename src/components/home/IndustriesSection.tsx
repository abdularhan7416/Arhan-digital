import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import guides from "@/data/industries.json";

export function IndustriesSection() {
  const priorityIndustries = guides.filter(([slug]) => !["restaurants", "cafes", "clinics", "salons", "gyms"].includes(slug)).slice(0, 7);
  return (
    <section className="container-shell py-16 sm:py-24" aria-label="Industries we support">
      <div className="max-w-3xl">
        <p className="eyebrow">Industries and operating environments</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Built for organisations with moving parts.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">We work with organisations managing multiple teams, locations, product lines or customer journeys. Our approach adapts to the systems, governance and commercial priorities of each sector.</p>
      </div>
      <div className="mt-10 grid gap-x-12 md:grid-cols-2">
        {priorityIndustries.map(([slug, name, title], index) => (
          <Link key={slug} to={"/industries/" + slug} className="group flex items-center justify-between gap-4 border-t border-white/12 py-5 transition hover:text-brand-200">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-300">0{index + 1}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">{name}</h3>
              <p className="mt-1 text-sm leading-6 text-white/55">{title}</p>
            </div>
            <ArrowUpRight className="shrink-0 text-brand-300" size={20} aria-hidden="true" />
          </Link>
        ))}
      </div>
      <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.035] p-5 sm:flex sm:items-center sm:justify-between">
        <p className="text-sm text-white/65">Have a different business model or a complex multi-site requirement?</p>
        <Link to="/contact" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-200 sm:mt-0">Discuss your organisation <ArrowUpRight size={16}/></Link>
      </div>
    </section>
  );
}
