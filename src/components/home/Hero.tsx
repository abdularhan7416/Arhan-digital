import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";
import { AutomationDemo } from "@/components/AutomationDemo";

export function Hero({ copy }: { copy?: { headline: string; intro: string } }) {
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-28 lg:pt-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_48%,#253149_0%,transparent_50%)]"
      />
      <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-brand-300" />
            Digital marketing agency in Hyderabad
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.35rem,5vw,4.75rem)] font-bold leading-[1.07] tracking-[-0.045em] text-white">
            {copy?.headline || (
              <>
                Turn enquiries
                <br />
                into{" "}
                <span className="bg-gradient-to-r text-[#F2C993]">
                  bookings.
                </span>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
            {copy?.intro ||
              "We help hotels, resorts and local businesses reach customers through Google and Meta ads, local SEO and websites. WhatsApp replies collect the details your team needs to confirm a booking."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp max-sm:w-full"
              onClick={() =>
                trackEvent("whatsapp_click", { location: "hero_link" })
              }
            >
              <MessageCircle size={18} /> Get a free demo on WhatsApp
            </a>
            <Link
              to="/portfolio"
              className="btn-secondary max-sm:w-full"
              onClick={() =>
                trackEvent("portfolio_visit", { location: "hero" })
              }
            >
              See our work <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>
        <div className="min-w-0">
          <AutomationDemo compact />
        </div>
      </div>
    </section>
  );
}
