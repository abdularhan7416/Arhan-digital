import { packages as fees, inr, terms } from "@/data/pricing";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCmsData } from '@/lib/useCmsData';
import { MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { PACKAGES } from '@/data/content';
import { waLink } from '@/lib/business';
import { trackEvent } from '@/lib/analytics';

export function PackagesSection() {
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const resize = () => setWide(desktop.matches);
    desktop.addEventListener('change', resize);
    return () => desktop.removeEventListener('change', resize);
  }, []);
  const {data: rows} = useCmsData<{id:string;name:string;ideal:string;featured:boolean;features:string[]}>('packages',[],{orderBy:'display_order'});
  const packages = rows.length ? rows : PACKAGES;
  return (
    <section id="pricing" className="bg-[#faf7f0] py-12 text-[#172135] sm:py-20" aria-label="Service packages">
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

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 70}>
              <div
                className={`flex h-full flex-col rounded-2xl border p-5 sm:p-7 ${
                  pkg.featured
                    ? 'border-[#185444] bg-[#143e35] text-white'
                    : 'border-[#101522]/12 bg-white text-[#101522]'
                }`}
              >
                {pkg.featured && (
                  <span className="mb-3 w-fit rounded-md bg-emerald-100 text-emerald-950 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                    Website + automation
                  </span>
                )}
                <h3 className="font-display text-xl font-bold">{pkg.name}</h3>
                <p className="my-3 text-2xl font-bold">{fees[pkg.name] ? "From " + inr(fees[pkg.name]*100) : "Custom quote"}</p>
                {fees[pkg.name] && <p className="mb-2 text-sm">50% advance from {inr(fees[pkg.name]*50)}</p>}
                <p className={`mt-1.5 text-sm ${pkg.featured ? 'text-white/80' : 'text-[#101522]/60'}`}>{pkg.ideal}</p>
                <details key={String(wide)} open={wide} className="mt-3 flex-1">
                  <summary className="cursor-pointer py-3 text-sm font-semibold lg:hidden">What’s included ({pkg.features.length})</summary>
                  <ul className="space-y-3 py-2">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
                          pkg.featured ? 'bg-emerald-200' : 'bg-brand-500'
                        }`}
                      />
                      {feature === "AI promotional videos" ? "1 AI promotional video up to 30 seconds" : feature}
                    </li>
                  ))}
                </ul>
                </details>
                <a
                  href={waLink(`Hi Syed, could you share details and pricing for the ${pkg.name} package?`)}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-6 !rounded-lg ${
                    pkg.featured
                      ? 'btn-whatsapp !bg-emerald-100'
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
