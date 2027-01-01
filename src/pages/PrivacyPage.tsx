import { Reveal } from '@/components/Reveal';
import { useSeo } from '@/lib/seo';
import { Link } from 'react-router-dom';
import { BUSINESS } from '@/lib/business';

export default function PrivacyPage() {
  useSeo({
    title: 'Privacy Policy | Arhan Digital',
    description: 'How Arhan Digital collects, uses and protects the information you share through our website and forms.',
    path: '/privacy-policy',
  });

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell max-w-3xl">
        <Reveal>
          <p className="eyebrow">Legal</p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white">Privacy Policy</h1>
          <p className="mt-3 text-sm text-white/50">Last updated: January 1, 2027</p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-white/70">
            <section>
              <h2 className="font-display text-xl font-bold text-white">1. Information We Collect</h2>
              <p className="mt-3">
                When you submit our contact form, we collect the details you provide: your name, business name,
                WhatsApp number, email address, business industry, service required, optional budget estimate and your
                project description. We do not collect any sensitive personal information, and we never ask for
                medical, financial or identity documents through this website.
              </p>
              <p className="mt-3">For billing, we store client and business names, services, amounts, dates, payment references and status. Razorpay processes payments on its hosted page. We share the invoice reference, amount, service description and expiry to create the link. Do not send us card details, PINs or OTPs.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">2. How We Use Your Information</h2>
              <p className="mt-3">
                We use your contact details to respond to you and schedule your free demonstration or
                discuss your project. We may contact you on WhatsApp, by phone or by email regarding your enquiry. We
                do not sell, rent or share your information with third parties for marketing purposes.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">3. Analytics</h2>
              <p className="mt-3">
                We use privacy-friendly analytics to understand which pages are visited and which buttons are clicked
                (for example, WhatsApp clicks and project brief submissions). Personal form details — your name, phone number,
                email or project description — are not intentionally sent to analytics tools.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">4. Data Storage and Security</h2>
              <p className="mt-3">
                We may record a broad referral category such as Google Ads or Instagram with your enquiry. We use it to measure how visitors find us. When the form saves an enquiry, we use Supabase for storage and request an email notification with
                the submitted details. If you choose WhatsApp, a separate chat opens with a greeting. You decide
                what to add and send. WhatsApp processes messages under its own privacy policy. Please leave
                passwords, payment details and identity documents out of your enquiry.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">5. Interactive Demonstrations</h2>
              <p className="mt-3">
                The automation demonstrations on this website use clearly labelled sample data only. They do not send
                real messages and do not collect any customer information.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">6. Your Rights</h2>
              <p className="mt-3">
                You may ask us at any time to share, correct or delete the enquiry details you submitted. Write to us
                at the email below and we will action your request promptly.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">7. Contact</h2>
              <p className="mt-3">
                For privacy questions or requests to access, correct or delete enquiry information, contact {BUSINESS.founder} through the{' '}
                <Link to="/contact#brief" className="font-medium text-brand-300 underline-offset-2 hover:underline">project enquiry form</Link>{' '}
                and begin your description with “Privacy request”, or use WhatsApp {BUSINESS.phoneDisplay}. {BUSINESS.location}.
              </p>
            </section>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
