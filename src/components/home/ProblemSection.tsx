import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const PROBLEMS = [
  'Customers waiting too long for replies',
  'Missed WhatsApp and Instagram enquiries',
  'Staff answering repetitive questions',
  'Unorganized customer information',
  'Outdated or slow websites',
  'Poor visibility on Google',
  'Inconsistent social media content',
  'Customer feedback getting overlooked',
  'Manual and time-consuming follow-ups',
];

export function ProblemSection() {
  return (
    <section className="section-light py-20 sm:py-28">
      <div className="container-shell">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl font-bold tracking-tight text-[#101522] sm:text-4xl">
            How Many Customers Are You Missing Every Day?
          </h2>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((problem, i) => (
            <Reveal key={problem} delay={i * 40}>
              <div className="flex h-full items-center gap-3 rounded-xl border border-[#101522]/10 bg-white px-4 py-4 shadow-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-600">
                  ?
                </span>
                <span className="text-sm font-medium text-[#101522]">{problem}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mx-auto mt-12 max-w-2xl text-center">
            <p className="text-base leading-relaxed text-[#101522]/70">
              We connect your marketing, website and customer communication into simple systems that help your
              business operate more efficiently.
            </p>
            <Link to="/contact" className="btn-primary mt-7">
              Let&apos;s Improve Your Business
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
