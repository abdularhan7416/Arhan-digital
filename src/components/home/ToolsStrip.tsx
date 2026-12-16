import { TOOLS } from '@/data/content';

export function ToolsStrip() {
  const items = [...TOOLS, ...TOOLS];
  return (
    <section className="border-y border-white/10 bg-ink-soft py-10" aria-label="Tools we work with">
      <div className="container-shell">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
          Tools We Work With
        </p>
        <p className="mt-1 text-center text-[11px] text-white/35">
          Independent tools used in our workflows — no official partnerships or certifications implied.
        </p>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-3">
            {items.map((tool, i) => (
              <span
                key={`${tool}-${i}`}
                className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white/70"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
