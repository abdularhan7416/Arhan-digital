import guides from "@/data/industries.json";
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/Reveal';
import { INDUSTRIES } from '@/data/content';

export function IndustriesSection() {
  return (
    <section className="py-20 sm:py-28" aria-label="Industries we serve">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow text-center">Industries We Serve</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built for your kind of business
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, i) => (
            <Reveal key={industry.name} delay={(i % 3) * 50}>
              <div className="h-full rounded-2xl border border-white/10 bg-navy/50 p-6 transition hover:border-brand-400/40">
                <h3 className="font-display text-base font-semibold text-white">{industry.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">{industry.useCase}</p>
                {guides.filter(g=>g[0]===["restaurants","hotels","clinics","salons","gyms","real-estate"][i]||(i===0&&g[0]==="cafes")).map(([slug,name])=><Link key={slug} className="mt-4 mr-4 inline-block text-sm text-emerald-300 underline" to={"/industries/"+slug}>{name} guide →</Link>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
