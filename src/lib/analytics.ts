type AnalyticsEvent =
  | 'whatsapp_click'
  | 'phone_call'
  | 'email_click'
  | 'demo_request'
  | 'demo_interaction'
  | 'contact_visit'
  | 'contact_form_submit'
  | 'portfolio_visit'
  | 'reviewqr_demo_click'
  | 'service_enquiry';

type EventPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Fires an analytics event when Google Analytics 4 (gtag) is present.
 * Never send personal form data — only the event name and non-identifying labels.
 */
export function trackEvent(event: AnalyticsEvent, payload: EventPayload = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', event, payload);
      reportConversion(event);
    }
  } catch {
    // Analytics must never break the UI.
  }
}

// Optional destinations from the owner's existing Google tag configuration.
export function reportConversion(event:AnalyticsEvent){
 const target=event==='contact_form_submit'?import.meta.env.VITE_ADS_FORM_TARGET:event==='whatsapp_click'?import.meta.env.VITE_ADS_WHATSAPP_TARGET:null
 if(typeof target==='string'&&/^AW-\d+\/[\w-]+$/.test(target)) window.gtag?.('event','conversion',{send_to:target})
}
