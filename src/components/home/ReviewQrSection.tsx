import { Link } from "react-router-dom";
import {
  ArrowRight,
  LayoutDashboard,
  Star,
  MessageSquare,
  QrCode,
} from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";
import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    title: "Create your business QR code.",
    description:
      "Download your unique QR code and place it on tables, receipts or the reception desk.",
  },
  {
    title: "Customers scan and share their experience.",
    description:
      "A mobile-friendly form with star ratings and comments — done in under a minute.",
  },
  {
    title: "Review feedback from your personal dashboard.",
    description:
      "Ratings, category insights and comments in one private dashboard.",
  },
];

const SAMPLE_FEEDBACK = [
  {
    name: "Customer A",
    rating: 5,
    comment: "Loved the ambience and the service was quick!",
    category: "Overall Experience",
  },
  {
    name: "Customer B",
    rating: 4,
    comment: "Great food. Slightly slow service during rush hour.",
    category: "Service",
  },
  {
    name: "Customer C",
    rating: 5,
    comment: "Best coffee in the area, will come back.",
    category: "Food Quality",
  },
];

export function ReviewQrSection() {
  return (
    <section
      className="section-light py-20 sm:py-28"
      aria-label="ReviewQR product"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow">Featured Product — Built by Us</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#101522] sm:text-4xl">
                Meet ReviewQR.
                <br />
                Your Customer Feedback Dashboard.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#101522]/70">
                Collect customer feedback through a simple QR code and
                understand customer experiences through a personal business
                dashboard. Every customer is treated equally — the optional
                public review link is available to all customers regardless of
                their rating.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <ol className="mt-8 space-y-4">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 font-display text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#101522]">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-sm text-[#101522]/60">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.reviewqrDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                  onClick={() =>
                    trackEvent("reviewqr_demo_click", { location: "homepage" })
                  }
                >
                  Try Live Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS.reviewqrUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#101522]/15 bg-white px-6 py-3 text-sm font-semibold text-[#101522] transition hover:border-[#101522]/35"
                >
                  Visit ReviewQR
                </a>
              </div>
            </Reveal>
          </div>

          {/* Dashboard preview */}
          <Reveal delay={140}>
            <div className="rounded-2xl border border-[#101522]/10 bg-white p-3 sm:p-5 shadow-xl shadow-[#101522]/5">
              <div className="flex flex-wrap gap-2 items-center justify-between">
                <div className="flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4 text-brand-500" />
                  <span className="text-sm font-bold text-[#101522]">
                    Feedback Dashboard
                  </span>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                  Sample Data
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-1 sm:gap-3">
                <div className="rounded-xl bg-mist p-1.5 sm:p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#101522]/50">
                    Avg Rating
                  </p>
                  <p className="mt-1 flex items-center gap-1 font-display text-xl font-bold text-[#101522]">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />{" "}
                    4.6
                  </p>
                </div>
                <div className="rounded-xl bg-mist p-1.5 sm:p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#101522]/50">
                    Responses
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[#101522]">
                    128
                  </p>
                </div>
                <div className="rounded-xl bg-mist p-1.5 sm:p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#101522]/50">
                    This Week
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[#101522]">
                    +14
                  </p>
                </div>
              </div>

              {/* Simple bar chart */}
              <div className="mt-4 rounded-xl border border-[#101522]/10 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-[#101522]/50">
                  Ratings distribution (sample)
                </p>
                <div className="mt-3 flex h-24 items-end gap-2">
                  {[20, 35, 30, 55, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                    >
                      <div
                        className={`w-full rounded-t-md ${i >= 3 ? "bg-brand-500" : "bg-brand-200"}`}
                        style={{ height: `${h * 0.75}%` }}
                      />
                      <span className="text-[10px] text-[#101522]/50">
                        {i + 1}★
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {SAMPLE_FEEDBACK.map((fb) => (
                  <div
                    key={fb.name}
                    className="flex items-start gap-3 rounded-xl border border-[#101522]/10 px-3.5 py-3"
                  >
                    <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#101522]">
                        {fb.name} ·{" "}
                        <span className="text-[#101522]/50">{fb.category}</span>
                      </p>
                      <p className="truncate text-xs text-[#101522]/65">
                        {fb.comment}
                      </p>
                    </div>
                    <span className="ml-auto flex shrink-0 gap-0.5">
                      {Array.from({ length: fb.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3 w-3 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-mist px-3.5 py-3">
                <QrCode className="h-5 w-5 text-brand-500" />
                <p className="text-xs text-[#101522]/60">
                  Your unique QR code links directly to this dashboard —
                  downloadable and ready to print.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
