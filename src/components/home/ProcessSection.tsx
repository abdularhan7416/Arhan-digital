import { Reveal } from '@/components/Reveal';
import { PROCESS_STEPS } from '@/data/content';

export function ProcessSection() {
  return (
    <section className="py-20 sm:py-28" aria-label="How we work">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow text-center">How We Work</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From first conversation to working solution
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-16 max-w-3xl">
          <div className="absolute left-[22px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-brand-500 via-violet-500 to-transparent sm:left-1/2" aria-hidden="true" />
          <div className="space-y-10">
            {PROCESS_STEPS.map((item, i) => (
              <Reveal key={item.step} delay={i * 60}>
                <div className={`relative flex gap-6 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-10' : 'sm:ml-auto sm:pl-10'}`}>
                  <span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border border-brand-400/50 bg-ink font-display text-xs font-bold text-brand-300 sm:left-auto sm:-right-[22px] sm:translate-x-0"
                    style={i % 2 === 0 ? {} : { left: '-22px', right: 'auto' }}
                  >
                    {item.step}
                  </span>
                  <div className="ml-14 sm:ml-0">
                    <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/60">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
