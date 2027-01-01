import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolioProjects } from '@/lib/usePortfolioProjects';
import { Reveal } from '@/components/Reveal';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';
import { trackEvent } from '@/lib/analytics';

export default function PortfolioPage() {
  const [filter, setFilter] = useState('All Demonstrations');
  const projects = usePortfolioProjects();
  const categories = [...new Set(projects.filter(p => p.slug !== 'reviewqr').map(p => p.category).filter(Boolean))];
  const active = categories.includes(filter) ? filter : 'All Demonstrations';
  const filtered = useMemo(
    () => active === 'All Demonstrations' ? projects.filter(p => p.slug !== 'reviewqr') : projects.filter(p => p.slug !== 'reviewqr' && p.category === active),
    [active, projects]
  );

  useSeo({
    title: 'Selected Digital Experience Examples | Arhan Digital',
    description: 'Review selected hospitality digital experience demonstrations by Arhan Digital. Examples show design and development capabilities and are not presented as enterprise case studies.',
    path: '/portfolio',
    jsonLd: breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Selected Work', path: '/portfolio' }]),
  });

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow">Portfolio · Demonstrations</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">Selected capability demonstrations—not borrowed client claims.</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/65">
            Explore selected website and digital-experience demonstrations. Each example shows aspects of our design and implementation approach. We distinguish demonstration work from commissioned client engagements and do not imply enterprise-scale results that have not been independently established.
          </p>
        </Reveal>

        <div className="mt-9 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:grid-cols-3">
          {[
            ['01', 'Clearer journeys', 'Make key information and next steps easier for customers to find.'],
            ['02', 'Connected enquiries', 'Create structured paths from a website visit to a useful team follow-up.'],
            ['03', 'Responsive delivery', 'Design experiences that remain usable across mobile, tablet and desktop.'],
          ].map(([n, title, body]) => (
            <div key={n} className="p-2">
              <p className="text-xs font-bold tracking-widest text-brand-300">{n}</p>
              <h2 className="mt-2 text-base font-semibold text-white">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-white/55">{body}</p>
            </div>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Demonstration filters">
            {['All Demonstrations', ...categories].map((f) => (
              <button key={f} type="button" aria-pressed={active === f} onClick={() => setFilter(f)}
                className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-medium transition ${active === f ? 'border-brand-400 bg-brand-500/20 text-white' : 'border-white/15 text-white/60 hover:border-white/35 hover:text-white'}`}>
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 60}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy/50 transition hover:border-brand-400/40">
                <div className={`group relative h-56 overflow-hidden bg-gradient-to-br ${project.accent ?? 'from-brand-500 to-violet-500'}`}>
                  {project.image ? <img src={project.image} alt={`${project.name} website preview`} loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]" /> : <div className="absolute inset-0 opacity-70" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101b31]/90 via-[#101b31]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">{project.industry}</p>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-white">{project.name}</h2>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-300">Demonstration project</p>
                  <p className="text-sm leading-7 text-white/70">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.features.map(feature => <span key={feature} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-white/60">{feature}</span>)}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3 pt-2">
                    <a href={project.url} target="_blank" rel="noreferrer" className="btn-primary !px-5 !py-2.5 text-xs" onClick={() => trackEvent('portfolio_visit', { project: project.slug })}>
                      View demonstration <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <Link to="/contact" className="btn-secondary !px-5 !py-2.5 text-xs">Discuss a similar requirement <ArrowRight className="h-3.5 w-3.5" /></Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-8">
          <p className="eyebrow">Your organisation deserves a solution designed around its requirements</p>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold text-white sm:text-3xl">The right solution starts with your operating reality.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60">Demonstrations are starting points for discussion, not pre-packaged solutions. For organisation-wide requirements, we begin with discovery, map stakeholders and existing systems, confirm access and dependencies, then document scope, ownership, milestones and acceptance criteria.</p>
          <Link to="/contact" className="btn-primary mt-6">Discuss your project <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}
