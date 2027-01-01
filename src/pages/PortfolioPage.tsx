import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolioProjects } from '@/lib/usePortfolioProjects';
import { Reveal } from '@/components/Reveal';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';
import { trackEvent } from '@/lib/analytics';

export default function PortfolioPage() {
  const [filter, setFilter] = useState('All Projects');
  const projects = usePortfolioProjects();

  const categories = [...new Set(projects.map(p => p.category).filter(Boolean))];
  const active = categories.includes(filter) ? filter : 'All Projects';
  const filtered = useMemo(
    () => active === 'All Projects' ? projects : projects.filter(p => p.category === active),
    [active, projects]
  );

  useSeo({
    title: 'Selected Digital Builds & Product Work | Arhan Digital',
    description:
      'Explore selected website builds, workflow examples and our own product. These examples demonstrate implementation capabilities and are not presented as enterprise client case studies.',
    path: '/portfolio',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Our Work', path: '/portfolio' },
    ]),
  });

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow">Portfolio</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Selected builds & capability demonstrations
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65">
            Review selected builds and product flows. We use working demonstrations to show how websites, enquiry capture, automation and dashboards can be designed before a larger programme is scoped.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Portfolio filters">
            {['All Projects', ...categories].map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={active === f}
                onClick={() => setFilter(f)}
                className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-medium transition ${
                  active === f
                    ? 'border-brand-400 bg-brand-500/20 text-white'
                    : 'border-white/15 text-white/60 hover:border-white/35 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 60}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy/50 transition hover:border-brand-400/50">
                {project.image || project.slug === "hotel-temple-tree" ? (
                  <img
                    src={project.image || '/temple-preview.webp'}
                    alt={`${project.name} website screenshot`}
                    loading="lazy"
                    className="h-44 w-full object-cover"
                  />
                ) : (
                  <div className={`relative h-44 bg-gradient-to-br ${project.accent ?? 'from-brand-500 to-violet-500'}`}>
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                      <span className="font-display text-2xl font-bold text-white drop-shadow sm:text-3xl">
                        {project.name}
                      </span>
                      <span className="mt-1 text-xs font-medium text-white/80">{project.industry}</span>
                    </div>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  {(project.image || project.slug === 'hotel-temple-tree') && <h2 className="mb-2 text-xl font-bold">{project.name}</h2>}
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-200">{project.slug === 'reviewqr' ? 'Our product' : 'Capability demo'}</p>
                  <p className="text-sm leading-relaxed text-white/75">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-white/60"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3 pt-2">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary !px-5 !py-2.5 text-xs"
                      onClick={() => trackEvent('portfolio_visit', { project: project.slug })}
                    >
                      View Live Website
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    {project.slug === 'reviewqr' ? (
                      <a
                        href="https://reviewqr-five.vercel.app/demo"
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary !px-5 !py-2.5 text-xs"
                        onClick={() => trackEvent('reviewqr_demo_click', { location: 'portfolio' })}
                      >
                        Try Live Demo
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link to="/contact" className="btn-secondary !px-5 !py-2.5 text-xs">
                        Discuss a similar site
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
