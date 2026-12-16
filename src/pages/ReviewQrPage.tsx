import { ArrowRight, LayoutDashboard, QrCode, Smartphone, Star, BarChart3, Download } from 'lucide-react';
import { BUSINESS } from '@/lib/business';
import { Reveal } from '@/components/Reveal';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';
import { trackEvent } from '@/lib/analytics';

const STEPS = [
  {
    icon: QrCode,
    title: 'Create your business QR code.',
    description: 'Download your unique QR code and place it on tables, receipts or the reception desk.',
  },
  {
    icon: Smartphone,
    title: 'Customers scan and share their experience.',
    description: 'A mobile-friendly form with star ratings and optional comments — done in under a minute, no app needed.',
  },
  {
    icon: LayoutDashboard,
    title: 'Review feedback from your personal dashboard.',
    description: 'Ratings, category insights and customer comments in one private dashboard built for business owners.',
  },
];

export default function ReviewQrPage() {
  useSeo({
    title: 'ReviewQR — QR Customer Feedback System | Arhan Digital',
    description:
      'Collect customer feedback with a QR code and understand customer experiences through a private business dashboard. Try the ReviewQR live demo with sample data.',
    path: '/services/reviewqr',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'ReviewQR', path: '/services/reviewqr' },
    ]),
  });

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell">
        <Reveal>
          <nav aria-label="Breadcrumb" className="text-xs text-white/45">
            <a href="/" className="hover:text-white">Home</a>
            <span className="mx-2">/</span>
            <span className="text-white/70">ReviewQR</span>
          </nav>
          <p className="mt-6 eyebrow">Our Own Product</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            ReviewQR — Customer Feedback, Made Simple
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
            Collect customer feedback through a simple QR code and understand customer experiences through a personal
            business dashboard. Built and maintained by Arhan Digital — proof that we ship real, working software.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={BUSINESS.reviewqrDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              onClick={() => trackEvent('reviewqr_demo_click', { location: 'reviewqr_page' })}
            >
              Try Live Demo
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={BUSINESS.reviewqrUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              onClick={() => trackEvent('reviewqr_demo_click', { location: 'reviewqr_page_secondary' })}
            >
              Visit ReviewQR
            </a>
          </div>
        </Reveal>

        {/* How it works */}
        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={i * 70}>
                <div className="h-full rounded-2xl border border-white/10 bg-navy/50 p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-bold text-brand-400">STEP {i + 1}</p>
                  <h2 className="mt-1.5 font-display text-lg font-semibold text-white">{step.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Features */}
        <Reveal>
          <h2 className="mt-20 font-display text-2xl font-bold text-white sm:text-3xl">
            Everything included with your ReviewQR setup
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: QrCode, label: 'Unique business QR codes' },
            { icon: Smartphone, label: 'Mobile-friendly feedback forms' },
            { icon: Star, label: 'Customer ratings' },
            { icon: LayoutDashboard, label: 'Private feedback dashboard' },
            { icon: BarChart3, label: 'Category-based feedback & analytics' },
            { icon: Download, label: 'Downloadable QR codes' },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.label} delay={(i % 3) * 50}>
                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-navy/50 px-5 py-4">
                  <Icon className="h-5 w-5 shrink-0 text-brand-400" />
                  <span className="text-sm font-medium text-white/80">{item.label}</span>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Fair treatment note */}
        <Reveal>
          <div className="mt-8 rounded-2xl border border-white/10 bg-navy/50 p-6">
            <p className="text-sm leading-relaxed text-white/70">
              <span className="font-semibold text-white">Fair to every customer:</span> the optional Google review link
              is available equally to all customers regardless of their rating — feedback is never filtered by score.
            </p>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal>
          <div className="mt-16 rounded-3xl border border-brand-400/30 bg-gradient-to-br from-brand-500/15 to-violet-500/10 p-8 text-center sm:p-12">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Try the live demo with sample data
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-white/65">
              Scan, rate and see the owner dashboard — the full experience, running with clearly labelled sample data.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={BUSINESS.reviewqrDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                onClick={() => trackEvent('reviewqr_demo_click', { location: 'reviewqr_cta' })}
              >
                Try Live Demo
              </a>
              <a href={waLinkReviewQr()} target="_blank" rel="noreferrer" className="btn-whatsapp">
                Ask About ReviewQR on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function waLinkReviewQr() {
  return `https://wa.me/${'916305276876'}?text=${encodeURIComponent(
    "Hi Syed, I visited Arhan Digital and I'm interested in ReviewQR for my business. Could you share more details and pricing?"
  )}`;
}
