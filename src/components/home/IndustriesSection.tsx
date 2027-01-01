import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import guides from "@/data/industries.json";

export function IndustriesSection() {
  return (
    <section className="container-shell py-16 sm:py-20" aria-label="Industries we support">
      <div className="max-w-3xl">
        <p className="eyebrow">Where we create leverage</p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Built for complex, multi-team businesses.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">We prioritise organisations with multiple services, branches, sales teams or customer journeys—while adapting the same connected capabilities to other sectors.</p>
      </div>
      <div className="mt-9 grid gap-x-12 md:grid-cols-2">
        {guides.slice(0, 8).map(([slug, name, title]) => (
          <Link key={slug} to={"/industries/" + slug}
            className="group flex items-center justify-between gap-4 border-t border-white/20 py-5 hover:text-emerald-200">
            <div>
              <h3 className="text-lg font-semibold">{name}</h3>
              <p className="mt-1 text-sm text-white/65">{title}</p>
            </div>
            <ArrowUpRight className="shrink-0 text-emerald-200" size={20} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}