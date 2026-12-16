type AnalyticsEvent =
  | 'whatsapp_click'
  | 'phone_call'
  | 'email_click'
  | 'demo_request'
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
    }
  } catch {
    // Analytics must never break the UI.
  }
}
