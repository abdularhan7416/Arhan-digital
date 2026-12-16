import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { waLink } from '@/lib/business';

export default function NotFoundPage() {
  useSeo({
    title: 'Page Not Found | Arhan Digital',
    description: 'The page you are looking for does not exist. Explore our services, portfolio or contact Arhan Digital.',
    path: '/404',
    noIndex: true,
  });

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center pt-24 pb-24 text-center">
      <div className="container-shell">
        <p className="font-display text-7xl font-bold gradient-text sm:text-8xl">404</p>
        <h1 className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl">This page took a wrong turn</h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/60">
          The page you are looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn-primary">
            Back to Home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/services" className="btn-secondary">
            Explore Services
          </Link>
          <a href={waLink()} target="_blank" rel="noreferrer" className="btn-whatsapp">
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
}
