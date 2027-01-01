import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useServices } from "@/lib/useServices";
import { Reveal } from "@/components/Reveal";

export function ServicesSection() {
  const SERVICES = useServices();
  return (
    <section className="py-20 sm:py-28" aria-label="Our capabilities">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow text-center">Integrated capabilities</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One partner across your full digital operation.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-white/60">
            Strategy, implementation and ongoing optimisation across the platforms your customers and teams already use.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.filter((service) => service.slug !== "reviewqr").map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 60}>
              <Link
                to={"/services/" + service.slug}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-navy/50 p-6 transition duration-300 hover:border-brand-400/50 hover:bg-navy"
              >
                <span className="text-xs font-bold text-brand-400">CAPABILITY {service.number}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{service.shortName}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/60">{service.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 transition group-hover:gap-2.5">
                  Explore capability <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}