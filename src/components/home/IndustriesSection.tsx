import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import guides from '@/data/industries.json';
import { INDUSTRIES } from '@/data/content';

export function IndustriesSection() {
  return (
    <section className="container-shell py-12 sm:py-20" aria-label="Industries we serve">
      <p className="eyebrow">Industry guides</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Follow an enquiry in your industry</h2>
      <div className="mt-8 grid gap-x-12 md:grid-cols-2">
        {guides.map(([slug, name, title]) => (
          <Link key={slug} to={'/industries/' + slug}
            className="group flex items-center justify-between gap-4 border-t border-white/20 py-4 hover:text-emerald-200">
            <div>
              <h3 className="text-lg font-semibold">{name}</h3>
              <p className="mt-1 text-sm text-white/75">{title}</p>
            </div>
            <ArrowUpRight className="shrink-0 text-emerald-200" size={20} aria-hidden="true" />
          </Link>
        ))}
        {INDUSTRIES.slice(6).map(({name, useCase}) => (
          <div key={name} className="border-t border-white/20 py-4">
            <h3 className="text-lg font-semibold">{name}</h3>
            <p className="mt-1 text-sm text-white/75">{useCase}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
