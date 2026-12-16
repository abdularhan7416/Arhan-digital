import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Mail,
  FileSpreadsheet,
  Bell,
  UserCheck,
  Zap,
} from 'lucide-react';
import { waLink } from '@/lib/business';
import { trackEvent } from '@/lib/analytics';

const STEPS = [
  { icon: MessageCircle, label: 'Customer Message', color: 'text-[#25D366] border-[#25D366]/40 bg-[#25D366]/10' },
  { icon: Zap, label: 'WhatsApp Automation', color: 'text-brand-300 border-brand-400/40 bg-brand-500/10' },
  { icon: UserCheck, label: 'Lead Captured', color: 'text-violet-400 border-violet-400/40 bg-violet-500/10' },
  { icon: FileSpreadsheet, label: 'Google Sheets', color: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10' },
  { icon: Mail, label: 'Email Notification', color: 'text-rose-300 border-rose-400/40 bg-rose-500/10' },
  { icon: Bell, label: 'Business Owner', color: 'text-amber-300 border-amber-400/40 bg-amber-500/10' },
];

export function WorkflowAnimation() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const interval = window.setInterval(() => setActive((a) => (a + 1) % STEPS.length), 1200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="rounded-2xl border border-white/10 bg-navy/50 p-5" aria-label="Automation workflow: customer message to business owner">
      <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
        Message journey through the automation
      </p>
      <div className="mt-4 grid gap-2">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          const isActive = i === active;
          return (
            <div key={step.label} className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 ${step.color} ${
                  isActive ? 'scale-110 shadow-lg shadow-brand-500/20' : 'opacity-40'
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div
                className={`flex-1 rounded-xl border px-3.5 py-2.5 text-sm transition-all duration-500 ${
                  isActive
                    ? 'border-white/20 bg-white/10 text-white'
                    : 'border-white/5 bg-white/[0.02] text-white/50'
                }`}
              >
                {step.label}
                {i < STEPS.length - 1 && (
                  <span className="sr-only">, then</span>
                )}
              </div>
              {i < STEPS.length - 1 && (
                <ArrowRight
                  className={`h-3.5 w-3.5 shrink-0 transition-opacity duration-500 ${
                    i === active - 1 || (active === 0 && i === STEPS.length - 1) ? 'text-brand-400 opacity-100' : 'text-white/20 opacity-40'
                  }`}
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-4 flex items-start gap-2 rounded-xl bg-brand-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-brand-200">
        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Interactive demonstration with sample data — no real messages are sent.
      </p>
      <Link
        to="/contact"
        className="btn-secondary mt-4 w-full !py-2.5 text-xs"
        onClick={() => trackEvent('demo_request', { location: 'hero_workflow' })}
      >
        Want this for your business? Get a Free Demo
      </Link>
    </div>
  );
}
