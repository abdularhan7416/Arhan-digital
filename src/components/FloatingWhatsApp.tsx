import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarClock, MessageCircle, Phone } from 'lucide-react';
import { demoLink } from '@/lib/demoLink';
import { telLink } from '@/lib/business';
import { trackEvent } from '@/lib/analytics';

export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  if (pathname === '/' || pathname === '/contact' || pathname.startsWith('/industries/') || pathname === '/portfolio') return null;
  return (
    <a
      href={demoLink(pathname)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Arhan Digital on WhatsApp"
      className="fixed bottom-20 right-4 z-40 hidden h-13 w-13 items-center justify-center rounded-full border border-white/15 bg-[#101b31] p-3.5 shadow-xl shadow-black/30 transition hover:-translate-y-0.5 hover:border-brand-300/50 md:bottom-6 md:flex"
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
    >
      <MessageCircle className="h-6 w-6 text-[#25D366]" />
    </a>
  );
}

export function MobileActionBar() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 240);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 backdrop-blur-xl transition-transform duration-300 md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="grid min-h-12 grid-cols-3 gap-px pb-[env(safe-area-inset-bottom)]">
        <a
          tabIndex={visible ? 0 : -1}
          href={demoLink(pathname)}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-[#25D366]"
          onClick={() => trackEvent('whatsapp_click', { location: 'mobile_bar' })}
        >
          <MessageCircle className="h-4 w-4" />
          Message
        </a>
        <a
          tabIndex={visible ? 0 : -1}
          href={telLink}
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-white"
          onClick={() => trackEvent('phone_call', { location: 'mobile_bar' })}
        >
          <Phone className="h-4 w-4 text-brand-400" />
          Call
        </a>
        <Link
          tabIndex={visible ? 0 : -1}
          to="/contact"
          className="flex items-center justify-center gap-1.5 bg-brand-500 py-3 text-xs font-semibold text-white"
          onClick={() => trackEvent('contact_visit', { location: 'mobile_bar' })}
        >
          <CalendarClock className="h-4 w-4" />
          Enquire
        </Link>
      </div>
    </div>
  );
}
