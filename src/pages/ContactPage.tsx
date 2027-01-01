import { isSupabaseConfigured } from '@/lib/supabaseClient';
import { useState, type FormEvent } from 'react';
import { ClipboardList, MapPin, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import { BUSINESS, telLink, waLink } from '@/lib/business';
import { Reveal } from '@/components/Reveal';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';
import { trackEvent } from '@/lib/analytics';
import { submitEnquiry } from '@/lib/enquiries';

const SERVICE_OPTIONS = [
  "Digital Marketing & Social Media Management",
  "Local SEO & Google Business Profile Growth",
  "Website Design, Development & Landing Pages",
  "Retail & E-commerce Automation",
  "WhatsApp Business Automation",
  "Instagram DM & Lead Automation",
  "CRM, Lead Management & Sales Follow-ups",
  "AI & Business Workflow Automation",
  "Google Ads & Meta Ads",
  "SEO & Content Marketing",
  "AI Video, Branding & Creative Production",
  "Email & Customer Retention Automation",
  "Multi-location / B2B Growth Programme",
  "Multiple Services",
  "Other",
];

const INDUSTRY_OPTIONS = [
  "Retail & E-commerce",
  "Gyms & Fitness",
  "Hotels & Hospitality",
  "Restaurants & Cafés",
  "Clinics & Healthcare",
  "Salons & Wellness",
  "Real Estate",
  "Automotive & Showrooms",
  "Manufacturing & Distribution",
  "Education",
  "Professional Services",
  "Technology & B2B",
  "Other",
];

const SERVICE_QUERY_MAP: Record<string, string> = {
  "paid-advertising": "Google Ads & Meta Ads",
  "retail-commerce-automation": "Retail & E-commerce Automation",
  "website-development": "Website Design, Development & Landing Pages",
  "whatsapp-automation": "WhatsApp Business Automation",
  "workflow-automation": "AI & Business Workflow Automation",
  "seo-digital-marketing": "SEO & Content Marketing",
  "instagram-automation": "Instagram DM & Lead Automation",
  "crm-dashboard-development": "CRM, Lead Management & Sales Follow-ups",
  "ai-video-creation": "AI Video, Branding & Creative Production",
  "email-automation": "Email & Customer Retention Automation",
  "business-automation": "Digital Marketing & Social Media Management",
};

const BUDGET_OPTIONS = [
  "Not sure yet",
  "₹40,000 - Business Starter",
  "₹1,00,000 - Business Growth",
  "₹2,00,000 - Complete Business Growth",
  "Above ₹2,00,000 - Custom scope",
];

interface FormState {
  fullName: string;
  businessName: string;
  whatsapp: string;
  email: string;
  industry: string;
  service: string;
  budget: string;
  description: string;
  consent: boolean;
}

const INITIAL: FormState = {
  fullName: '',
  businessName: '',
  whatsapp: '',
  email: '',
  industry: '',
  service: '',
  budget: 'Not sure yet',
  description: '',
  consent: false,
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get("service") ?? "";
    const requestedPackage = params.get("package") ?? "";
    const packageDetails: Record<string, { budget: string; description: string }> = {
      "growth-foundation": { budget: BUDGET_OPTIONS[1], description: "I am interested in the ₹40,000 Business Starter package. Please share the next steps and confirm the scope for my business." },
      "growth-engine": { budget: BUDGET_OPTIONS[2], description: "I am interested in the ₹1,00,000 Business Growth package. Please share the next steps and confirm the scope for my business." },
      "integrated-growth": { budget: BUDGET_OPTIONS[3], description: "I am interested in the ₹2,00,000 Complete Business Growth package. Please share the next steps and confirm the scope for my business." },
    };
    const selectedPackage = packageDetails[requestedPackage];
    return {
      ...INITIAL,
      service: SERVICE_QUERY_MAP[requestedService] ?? (selectedPackage ? "Multiple Services" : ""),
      budget: selectedPackage?.budget ?? INITIAL.budget,
      description: selectedPackage?.description ?? INITIAL.description,
    };
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');

  useSeo({
    title: 'Plan a Digital Growth Project | Arhan Digital',
    description:
      "Tell Arhan Digital about your business, marketing goals and automation needs. We will recommend a suitable solution and project investment range.",
    path: '/contact',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  });

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (form.businessName.trim().length < 2) next.businessName = 'Please enter your business name.';
    const digits = form.whatsapp.replace(/[^\d]/g, '');
    if (digits.length < 10) next.whatsapp = 'Enter your WhatsApp number with country code (e.g. +91...).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.';

    if (!form.service) next.service = 'Please choose a service.';
    if (form.description.trim().length < 10) next.description = 'Please outline the business challenge and the outcome you need.';
    if (!form.consent) next.consent = 'Please allow us to contact you about your enquiry.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const whatsappFallback = () => waLink(form.service === 'Performance Marketing (Google & Meta)' ? 'Hi Syed, I would like to discuss a performance marketing project for our business.' : 'Hi Syed, I would like to discuss a digital growth and automation project.');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if(status==='submitting'||new FormData(e.currentTarget as HTMLFormElement).get('fax_number')) return;
    if (!validate()) {
      const target = e.currentTarget as HTMLFormElement;
      requestAnimationFrame(() => {
        target.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }
    if (!isSupabaseConfigured || status === 'error') {
      window.open(whatsappFallback(), '_blank', 'noopener,noreferrer');
      return;
    }
    setStatus('submitting');
    setServerError('');

    const result = await submitEnquiry({
      full_name: form.fullName.trim(),
      business_name: form.businessName.trim(),
      whatsapp: form.whatsapp.trim(),
      email: form.email.trim(),
      industry: form.industry.trim() || 'Unspecified',
      service: form.service,
      budget: form.budget,
      description: form.description.trim(),
    }).catch(() => ({ok: false as const, error: 'We could not confirm receipt. Please contact Syed on WhatsApp.'}));

    if (result.ok) {
      setStatus('success');
      trackEvent('contact_form_submit', { service: form.service });
      setForm(INITIAL);
    } else {
      setStatus('error');
      setServerError(result.error ?? 'Something went wrong. Please try again or message us on WhatsApp.');
    }
  };

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let’s find the right growth solution for your business
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65">
            Tell us what kind of business you run, what is slowing growth and what you want to improve. We will recommend relevant services and a realistic project scope.
          </p>
        </Reveal>

        {status !== 'success' && <a href="#brief" className="mt-4 inline-flex min-h-11 items-center font-semibold text-emerald-200 underline underline-offset-4 lg:hidden">Go to the enquiry form ↓</a>}
        <div className="mt-5 grid gap-6 lg:mt-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact info */}
          <Reveal delay={60}>
            <div className="space-y-3">
              <div className="rounded-2xl border border-white/10 bg-navy/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">A direct point of contact</p>
                <p className="mt-2 text-sm leading-7 text-white/65">Arhan Digital is founder-led. Your initial brief is reviewed directly by the project lead, and any specialist delivery requirements are discussed before scope is confirmed.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-navy/50 p-4">
                <p className="font-display text-base font-semibold text-white">{BUSINESS.founder}</p>
                <p className="mt-0.5 text-xs text-brand-300">Founder, {BUSINESS.name}</p>
                <ul className="mt-3 space-y-1 text-sm">
                  <li>
                    <a
                      href={waLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-11 items-center gap-3 text-white/70 transition hover:text-white"
                      onClick={() => trackEvent('whatsapp_click', { location: 'contact_page' })}
                    >
                      <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" />
                      WhatsApp: {BUSINESS.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={telLink}
                      className="flex min-h-11 items-center gap-3 text-white/70 transition hover:text-white"
                      onClick={() => trackEvent('phone_call', { location: 'contact_page' })}
                    >
                      <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                      {BUSINESS.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a href="#brief" className="flex min-h-11 items-center gap-3 text-white/70 transition hover:text-white">
                      <ClipboardList className="h-4 w-4 shrink-0 text-brand-400" />
                      Submit a structured project brief
                    </a>
                  </li>
                  <li className="flex min-h-11 items-center gap-3 text-white/70">
                    <MapPin className="h-4 w-4 shrink-0 text-brand-400" />
                    {BUSINESS.location}
                  </li>
                </ul>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-navy/50 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <p className="text-sm leading-relaxed text-white/60">
                  Your details are used to assess and respond to this enquiry. Avoid submitting credentials, sensitive personal data or confidential business information.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-navy/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">What happens next</p>
                <ol className="mt-4 space-y-4">
                  {[
                    ["01", "Brief review", "We review your goals, current systems and the challenge you described."],
                    ["02", "Initial discussion", "If the requirement is a fit, we arrange a conversation with the relevant project lead."],
                    ["03", "Written next step", "Scope, dependencies, milestones and investment are discussed before any delivery commitment."],
                  ].map(([number, title, body]) => (
                    <li key={number} className="flex gap-3">
                      <span className="pt-0.5 text-xs font-semibold text-brand-300">{number}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">{title}</p>
                        <p className="mt-1 text-xs leading-5 text-white/55">{body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            {status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-10 text-center">
                <ShieldCheck className="h-10 w-10 text-emerald-400" />
                <h2 className="mt-5 font-display text-2xl font-bold text-white">Enquiry received!</h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
                  Thank you — your project brief has been submitted. We will review the information and follow up using the contact details you provided to confirm fit and the appropriate next step.
                </p>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp mt-7"
                  onClick={() => trackEvent('whatsapp_click', { location: 'form_success' })}
                >
                  <MessageCircle className="h-4 w-4" />
                  Continue on WhatsApp
                </a>
              </div>
            ) : (
              <form id="brief" aria-label="Organisation project brief" tabIndex={-1} onSubmit={handleSubmit} noValidate className="rounded-2xl border border-white/10 bg-navy/50 p-4 sm:p-8">
                <h2 className="text-2xl font-bold">Project enquiry</h2>
                <p className="mb-6 mt-2 text-sm text-white/65">Share enough context for us to understand the requirement. Please do not include passwords, confidential records or payment details in this form.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name *" error={errors.fullName}>
                    <input
                      aria-invalid={!!errors.fullName} type="text"
                      value={form.fullName}
                      onChange={(e) => set('fullName', e.target.value)}
                      className="input-dark"
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Organisation Name *" error={errors.businessName}>
                    <input
                      aria-invalid={!!errors.businessName} type="text"
                      value={form.businessName}
                      onChange={(e) => set('businessName', e.target.value)}
                      className="input-dark"
                      placeholder="Your organisation name"
                      autoComplete="organization"
                    />
                  </Field>
                  <Field label="Phone / WhatsApp (with country code) *" error={errors.whatsapp}>
                    <input
                      aria-invalid={!!errors.whatsapp} type="tel"
                      value={form.whatsapp}
                      onChange={(e) => set('whatsapp', e.target.value)}
                      className="input-dark"
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                    />
                  </Field>
                  <Field label="Email Address *" error={errors.email}>
                    <input
                      aria-invalid={!!errors.email} type="email"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      className="input-dark"
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </Field>
                  <input name="fax_number" aria-hidden="true" tabIndex={-1} autoComplete="off" className="absolute -left-[10000px]" /><Field label="Business Type / Industry (optional)" error={errors.industry}>
                    <select
                      aria-invalid={!!errors.industry}
                      value={form.industry}
                      onChange={(e) => set('industry', e.target.value)}
                      className="input-dark [color-scheme:dark]"
                    >
                      <option value="">Select your business type</option>
                      {INDUSTRY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-navy">{opt}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Service Required *" error={errors.service}>
                    <select
                      aria-invalid={!!errors.service} value={form.service}
                      onChange={(e) => set('service', e.target.value)}
                      className="input-dark [color-scheme:dark]"
                    >
                      <option value="">Select a service</option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-navy">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="mt-4">
                  <Field label="Indicative Project Investment (Optional)">
                    <select
                      aria-invalid={!!errors.budget} value={form.budget}
                      onChange={(e) => set('budget', e.target.value)}
                      className="input-dark [color-scheme:dark]"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-navy">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="mt-4">
                  <Field label="Project Description *" error={errors.description}>
                    <textarea
                      maxLength={3000} aria-invalid={!!errors.description} value={form.description}
                      onChange={(e) => set('description', e.target.value)}
                      className="input-dark min-h-28 resize-y"
                      placeholder="Describe your current process, teams involved, systems in use and what you want to improve."
                    />
                  </Field>
                </div>

                <div className="mt-5">
                  <label className="flex items-start gap-3 text-sm text-white/65">
                    <input
                      type="checkbox" aria-invalid={!!errors.consent}
                      checked={form.consent}
                      onChange={(e) => set('consent', e.target.checked)}
                      className="mt-1 h-5 w-5 shrink-0 rounded border-white/30 bg-white/5 accent-brand-500"
                    />
                    <span>
                      I agree to be contacted by Arhan Digital about my enquiry. See our <a className="underline" href="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>. {errors.consent && (
                        <span className="block text-xs text-red-400">{errors.consent}</span>
                      )}
                    </span>
                  </label>
                </div>

                {status === 'error' && (
                  <div role="alert" className="mt-5 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {serverError}
                  </div>
                )}

                <button type="submit" disabled={status === 'submitting'} className="btn-primary mt-7 w-full sm:w-auto">
                  {status === 'submitting' ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      {!isSupabaseConfigured || status === 'error' ? 'Continue to WhatsApp' : form.service === 'Performance Marketing (Google & Meta)' ? 'Request a performance marketing proposal' : 'Submit Project Brief'}
                    </>
                  )}
                </button>

                <p className="mt-4 text-xs leading-relaxed text-white/45">
                  {!isSupabaseConfigured || status === 'error' ? (
                    <>WhatsApp opens with a prepared message. Add your project context there and tap Send. For a structured enquiry, use the project brief above.</>
                  ) : <a href={whatsappFallback()} target="_blank" rel="noreferrer" className="font-semibold text-[#25D366]">Start a separate WhatsApp chat</a>}
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-white/70">{label}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}
