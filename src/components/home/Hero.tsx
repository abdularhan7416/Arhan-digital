import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";
import { rates, inr } from "@/data/pricing";

const website = rates.find(([slug]) => slug === "website-development");
const whatsapp = rates.find(([slug]) => slug === "whatsapp-automation");

export function Hero({ copy }: { copy?: { headline: string; intro: string } }) {
  return (
    <section className="pt-16">
      <div className="bg-[#faf7f0] text-[#172135]">
        <div className="container-shell grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
          <div>
            <p className="flex items-center gap-3 text-sm font-semibold text-[#235247]">
              <span className="h-px w-7 bg-current" />
              Digital marketing agency in Hyderabad
            </p>
            <h1 className="mt-5 text-[clamp(2.6rem,5.1vw,4.55rem)] font-bold leading-[1.03] tracking-[-0.055em]">
              {copy?.headline || <>Turn enquiries<br />into <em className="font-serif font-normal tracking-[-0.04em] text-[#206452]">bookings.</em></>}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-700 sm:text-lg">
              {copy?.intro || "We build websites, run Google and Meta ads, and set up WhatsApp replies so your team can confirm a table, a room or an appointment."}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={waLink("Hi Syed, can you show me a five-minute demo for my business?")}
                target="_blank" rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#185444] px-5 text-sm font-semibold text-white hover:bg-[#113e33] max-sm:w-full"
                onClick={() => trackEvent("whatsapp_click", { location: "hero_link" })}>
                <MessageCircle size={18} /> Get a free demo on WhatsApp
              </a>
              <a href="#pricing" className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold underline underline-offset-4 max-sm:w-full">
                Compare packages ↓
              </a>
            </div>
            {website && whatsapp && (
              <p className="mt-4 text-sm leading-6 text-slate-600">
                <span className="block sm:inline">Websites from {inr(website[2]*100)}</span><span className="hidden sm:inline"> · </span><span className="inline-block">WhatsApp setup from {inr(whatsapp[2]*100)}</span>
              </p>
            )}
          </div>
          <figure className="min-w-0">
            <a href="https://hotel-temple-tree.vercel.app/" target="_blank" rel="noreferrer"
              className="group block" onClick={() => trackEvent("portfolio_visit", { project: "hotel-temple-tree", location: "hero" })}>
              <div className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_16px_36px_-18px_#52311f55]">
                <div aria-hidden="true" className="flex gap-1.5 border-b bg-stone-100 px-4 py-2.5">
                  {[1,2,3].map(i => <span key={i} className="h-2 w-2 rounded-full bg-stone-300" />)}
                </div>
                <img src="/temple-preview.webp" width="1000" height="664" alt="Hotel Temple Tree demo website with a rooftop terrace and a WhatsApp booking button" className="w-full" />
              </div>
              <div className="mt-5 flex items-center justify-between gap-2 text-sm">
                <span><strong>Hotel Temple Tree</strong> · Demo site</span>
                <span className="flex items-center gap-1 font-semibold text-[#185444] group-hover:underline">Visit site <ArrowUpRight size={16} /></span>
              </div>
            </a>
            <figcaption className="mt-2 text-sm text-slate-600">Guests can check room rates and ask about dates on WhatsApp.</figcaption>
          </figure>
        </div>
        <div className="container-shell flex flex-wrap justify-between gap-3 border-t border-black/15 py-6 text-sm font-semibold">
          <Link to="/portfolio" onClick={() => trackEvent("portfolio_visit", { location: "hero" })} className="hover:underline">See more work ↗</Link>
          <a href="#demo" className="hover:underline">Try a sample chat ↓</a>
        </div>
      </div>
    </section>
  );
}
