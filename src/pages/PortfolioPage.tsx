import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PORTFOLIO_FILTERS, PROJECTS } from '@/data/projects';
import { useCmsData } from '@/lib/useCmsData';
import { Reveal } from '@/components/Reveal';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';
import { trackEvent } from '@/lib/analytics';

interface CmsProject {
  id: string;
  slug: string;
  name: string;
  category: string;
  industry: string;
  description: string;
  features: string[];
  url: string;
  image: string | null;
  display_order: number;
}

function usePortfolioProjects() {
  const { data: cmsProjects } = useCmsData<CmsProject>('portfolio_projects', [], {
    orderBy: 'display_order',
    ascending: true,
  });
  if (cmsProjects.length > 0) {
    return cmsProjects.map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      industry: p.industry,
      description: p.description,
      features: p.features ?? [],
      url: p.url,
      image: p.image,
      kind: p.slug === 'reviewqr' ? 'Own product' : 'Client-style demo project',
    }));
  }
  return PROJECTS.map((p) => ({ ...p, image: null, accent: p.accent }));
}

export default function PortfolioPage() {
  const [filter, setFilter] = useState('All Projects');
  const projects = usePortfolioProjects();

  const filtered = useMemo(
    () => (filter === 'All Projects' ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects]
  );

  useSeo({
    title: 'Our Work — Websites, Automation & SaaS Projects | Arhan Digital',
    description:
      'Explore real websites and products built by Arhan Digital: restaurant, hotel, gym, salon and legal websites plus ReviewQR, our own customer feedback SaaS.',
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
            Explore What We&apos;ve Built
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65">
            These are real, live projects — demonstration builds and our own products. We let you open and test the
            actual work instead of inventing client logos, statistics or endorsements.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Portfolio filters">
            {PORTFOLIO_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  filter === f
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
                {project.image ? (
                  <img
                    src={project.image}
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
                  <p className="text-sm leading-relaxed text-white/65">{project.description}</p>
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
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary !px-5 !py-2.5 text-xs"
                      >
                        View Project Details
                      </a>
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
