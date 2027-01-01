import { terms } from "@/data/pricing";
import { Link } from "react-router-dom";
import { Reveal } from '@/components/Reveal';
import { useSeo } from '@/lib/seo';
import { BUSINESS } from '@/lib/business';

export default function TermsPage() {
  useSeo({
    title: 'Terms and Conditions | Arhan Digital',
    description: 'Terms of service for using the Arhan Digital website and engaging our digital services.',
    path: '/terms',
  });

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell max-w-3xl">
        <Reveal>
          <p className="eyebrow">Legal</p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white">Terms and Conditions</h1>
          <p className="mt-3 text-sm text-white/50">Last updated: January 1, 2027</p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-white/70">
            <section>
              <h2 className="font-display text-xl font-bold text-white">1. About These Terms</h2>
              <p className="mt-3">
                These terms govern your use of the Arhan Digital website. By using this website or submitting an
                enquiry, you agree to these terms. Project-specific engagements are governed by the written scope,
                timeline and cost agreed with you before work begins.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">2. Services</h2>
              <p className="mt-3">
                Arhan Digital provides corporate digital experience development, CRM and dashboard implementation, AI and workflow automation, technical SEO, performance marketing, AI-assisted creative production and related digital services. Pricing and timelines depend on project requirements and are always
                confirmed in writing before work starts. Third-party software subscriptions, platform fees, domains
                and hosting are billed by their respective providers and are separate from our service charges.
              </p>
              <h3 className="mt-5 font-semibold text-white">Payment, cancellation and refund requests</h3>
              <p className="mt-3">{terms} Your written proposal specifies the exact amount and deadline. Use the private payment link issued for that invoice.</p>
              <p className="mt-3">To cancel or request a refund, submit a request through the <Link to="/contact#brief" className="font-medium text-brand-300 underline-offset-2 hover:underline">business enquiry form</Link> and include your invoice reference. We review the agreed scope, work already delivered and any approved third-party costs, then confirm the outcome and any refund timeline in writing. Please report duplicate payments with both transaction references.</p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">3. No Guaranteed Results</h2>
              <p className="mt-3">
                We do not guarantee specific search rankings, traffic numbers, revenue increases or platform outcomes.
                SEO and marketing results depend on many factors, including competition and search engine changes. We
                commit to transparent, ethical work and honest reporting.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">4. Demonstrations and Sample Data</h2>
              <p className="mt-3">
                Selected demonstrations on this website are provided for capability evaluation only. They are not represented as production deployments or measured client outcomes. Any sample data shown in a demonstration is illustrative and must not be treated as real customer information.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">5. Intellectual Property</h2>
              <p className="mt-3">
                Upon full payment, deliverables created specifically for your project (website content, designs,
                automation configurations) become yours. Tools, frameworks and third-party platforms remain governed
                by their own licenses. We may showcase completed work in our portfolio unless you ask us not to.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">6. Limitation of Liability</h2>
              <p className="mt-3">
                To the maximum extent permitted by law, Arhan Digital is not liable for indirect or consequential
                losses arising from the use of this website or our services. Our total liability for any claim is
                limited to the amount paid for the service in question.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-white">7. Contact</h2>
              <p className="mt-3">
                Questions about these terms? Contact {BUSINESS.founder} through the{' '}
                <Link to="/contact#brief" className="font-medium text-brand-300 underline-offset-2 hover:underline">business enquiry form</Link>{' '}
                or WhatsApp {BUSINESS.phoneDisplay}. {BUSINESS.location}.
              </p>
            </section>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
