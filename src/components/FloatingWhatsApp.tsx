import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, MessageCircle, Phone } from 'lucide-react';
import { telLink, waLink } from '@/lib/business';
import { trackEvent } from '@/lib/analytics';

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Arhan Digital on WhatsApp"
      className="fixed bottom-20 right-4 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] p-3.5 shadow-lg shadow-[#25D366]/30 transition hover:scale-105 md:bottom-6"
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
    >
      <MessageCircle className="h-6 w-6 text-[#062613]" />
    </a>
  );
}

export function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 240);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 backdrop-blur-xl transition-transform duration-300 md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="grid grid-cols-3 gap-px">
        <a
          href={waLink()}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-[#25D366]"
          onClick={() => trackEvent('whatsapp_click', { location: 'mobile_bar' })}
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href={telLink}
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-white"
          onClick={() => trackEvent('phone_call', { location: 'mobile_bar' })}
        >
          <Phone className="h-4 w-4 text-brand-400" />
          Call Now
        </a>
        <Link
          to="/contact"
          className="flex items-center justify-center gap-1.5 bg-brand-500 py-3 text-xs font-semibold text-white"
          onClick={() => trackEvent('demo_request', { location: 'mobile_bar' })}
        >
          <CalendarClock className="h-4 w-4" />
          Free Demo
        </Link>
      </div>
    </div>
  );
}
