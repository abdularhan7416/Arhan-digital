import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePortfolioProjects } from '@/lib/usePortfolioProjects';
import { Reveal } from '@/components/Reveal';
import { trackEvent } from '@/lib/analytics';

export function PortfolioPreview() {
  const featured = usePortfolioProjects()
    .map(project => ({ project, priority: /hotel|resort|hospitality|restaurant|bistro|café/i.test(project.industry + ' ' + project.name) ? 1 : 0 }))
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 3).map(item => item.project);

  return (
    <section className="py-14 sm:py-20" aria-label="Our portfolio">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow text-center">Capability demonstrations</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            See how we approach digital experiences.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-white/60">
            Explore selected demonstrations of responsive design, digital presentation and customer journeys. These examples illustrate our capabilities; they are not presented as enterprise client case studies.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 60}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy/50 transition hover:border-brand-400/50">
                <div className={`relative h-36 bg-gradient-to-br ${project.accent}`}>
                  {project.image && <img src={project.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50"/>}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-2xl font-bold text-white/95 drop-shadow">{project.name}</span>
                  </div>
                  <span className="absolute right-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-brand-300">{project.industry}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{project.description}</p>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-300 transition group-hover:gap-2.5"
                    onClick={() => trackEvent('portfolio_visit', { project: project.slug })}
                  >
                    View Demonstration
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 text-center">
            <Link to="/portfolio" className="btn-secondary">
              View Full Portfolio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>


      </div>
    </section>
  );
}
