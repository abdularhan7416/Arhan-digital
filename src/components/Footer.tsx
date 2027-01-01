import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { LogoWithName } from '@/components/Logo';
import { SERVICES } from '@/data/services';
import { BUSINESS, SOCIAL_LINKS, mailLink, telLink, waLink } from '@/lib/business';

const QUICK_LINKS = [
  { label: 'Pay Invoice', to: '/pay-invoice' },
  { label: 'Services across India', to: '/digital-marketing-agency-india' },
  { label: 'Home', to: '/' },
  { label: 'Our Work', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms' },
];

export function Footer() {
  const socials = SOCIAL_LINKS.filter((s) => s.url !== null);\n  const coreServices = SERVICES.filter((service) => service.slug !== 'reviewqr');

  return (
    <footer className="border-t border-white/10 bg-ink-soft">
      <div className="container-shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <LogoWithName />
          <p className="mt-2 text-sm font-medium text-brand-300">{BUSINESS.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Arhan Digital connects digital growth and business operations through websites, custom CRM dashboards, AI and workflow automation, SEO, performance marketing, customer messaging and creative production.
          </p>
          {socials.length > 0 && (
            <div className="mt-5 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url as string}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/70 transition hover:border-white/40 hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-white/60 transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="mt-4 space-y-2.5">
            {coreServices.map((service) => (
              <li key={service.slug}>
                <Link to={`/services/${service.slug}`} className="text-sm text-white/60 transition hover:text-white">
                  {service.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li>
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailLink} className="flex items-center gap-2.5 break-all transition hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              {BUSINESS.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="container-shell text-center text-xs text-white/40">
          © {new Date().getFullYear()} Arhan Digital. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
