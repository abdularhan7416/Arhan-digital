import { packages as fees, inr, terms } from "@/data/pricing";
import { Link } from "react-router-dom";
import { useCmsData } from '@/lib/useCmsData';
import { MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { PACKAGES } from '@/data/content';
import { waLink } from '@/lib/business';
import { trackEvent } from '@/lib/analytics';

export function PackagesSection() {
  const {data: rows} = useCmsData<{id:string;name:string;ideal:string;featured:boolean;features:string[]}>('packages',[],{orderBy:'display_order'});
  const packages = rows.length ? rows : PACKAGES;
  return (
    <section id="pricing" className="section-light py-20 sm:py-28" aria-label="Service packages">
      <div className="container-shell">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Service Packages</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-3xl font-bold tracking-tight text-[#101522] sm:text-4xl">
            Website and automation packages
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-[#101522]/65">
            One-time starting prices. We agree on the scope and final quote before you pay.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 70}>
              <div
                className={`flex h-full flex-col rounded-2xl border p-7 ${
                  pkg.featured
                    ? 'border-brand-500 bg-[#101522] text-white shadow-xl shadow-brand-500/10'
                    : 'border-[#101522]/12 bg-white text-[#101522]'
                }`}
              >
                {pkg.featured && (
                  <span className="mb-3 w-fit rounded-full bg-brand-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Website + automation
                  </span>
                )}
                <h3 className="font-display text-xl font-bold">{pkg.name}</h3>
                <p className="my-3 text-2xl font-bold">{fees[pkg.name] ? "From " + inr(fees[pkg.name]*100) : "Custom quote"}</p>
                {fees[pkg.name] && <p className="mb-2 text-sm">50% advance from {inr(fees[pkg.name]*50)}</p>}
                <p className={`mt-1.5 text-sm ${pkg.featured ? 'text-white/60' : 'text-[#101522]/60'}`}>{pkg.ideal}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
                          pkg.featured ? 'bg-brand-400' : 'bg-brand-500'
                        }`}
                      />
                      {feature === "AI promotional videos" ? "1 AI promotional video up to 30 seconds" : feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(`Hi Syed, could you share details and pricing for the ${pkg.name} package?`)}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-8 ${
                    pkg.featured
                      ? 'btn-whatsapp'
                      : 'inline-flex items-center justify-center gap-2 rounded-full border border-[#101522]/15 bg-white px-6 py-3 text-sm font-semibold text-[#101522] transition hover:border-[#101522]/35'
                  }`}
                  onClick={() => trackEvent('whatsapp_click', { location: 'package', package: pkg.id })}
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask about this package
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center text-[#101522]">
          <p className="font-semibold">Enterprise · Custom quote for larger projects</p>
          <p className="mx-auto my-4 max-w-3xl text-sm leading-6">{terms}</p>
          <Link className="font-semibold text-blue-800 underline" to="/services">Compare individual service prices →</Link>
        </div>
      </div>
    </section>
  );
}
