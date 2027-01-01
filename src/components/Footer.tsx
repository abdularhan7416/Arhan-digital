import { Link } from 'react-router-dom';
import { ClipboardList, MapPin, Phone } from 'lucide-react';
import { LogoWithName } from '@/components/Logo';
import { SERVICES } from '@/data/services';
import { BUSINESS, SOCIAL_LINKS, telLink, waLink } from '@/lib/business';

const QUICK_LINKS = [
  { label: 'Capabilities', to: '/services' },
  { label: 'Digital Marketing Agency in Hyderabad', to: '/digital-marketing-agency-hyderabad' },
  { label: 'Home', to: '/' },
  { label: 'Selected Work', to: '/portfolio' },
  { label: 'Our Approach', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms' },
];

export function Footer() {
  const socials = SOCIAL_LINKS.filter((s) => s.url !== null);
  const coreServices = SERVICES.filter((service) => service.slug !== 'reviewqr');

  return (
    <footer className="border-t border-white/10 bg-ink-soft">
      <div className="container-shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <LogoWithName />
          <p className="mt-2 text-sm font-medium text-brand-300">{BUSINESS.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            A founder-led digital technology and growth practice helping organisations plan digital experiences, connect business systems and improve operational workflows. Engagement scope, delivery responsibilities and handover are documented before implementation.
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
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Business enquiries</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li>
              <a
                href={telLink}
                className="flex items-center gap-2.5 transition hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={waLink()} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 transition hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-[#25D366]" />
                WhatsApp business enquiry
              </a>
            </li>
            <li>
              <Link to="/contact#brief" className="flex items-center gap-2.5 transition hover:text-white">
                <ClipboardList className="h-4 w-4 shrink-0 text-brand-400" />
                Submit a project brief
              </Link>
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
          © {new Date().getFullYear()} Arhan Digital. All rights reserved. · Hyderabad, India
        </p>
      </div>
    </footer>
  );
}
