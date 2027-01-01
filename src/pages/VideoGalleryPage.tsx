import { Rate } from "@/components/Rate";
import { useCmsData } from "@/lib/useCmsData";
import { useServices } from "@/lib/useServices";
import { Play, Volume2, Maximize2, Video } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";
import { waLink } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";

export default function VideoGalleryPage() {
  useSeo({
    title:
      "AI Video Creation — Reels, Shorts & Promotional Videos | Arhan Digital",
    description:
      "AI-assisted promotional videos, Instagram reels, YouTube shorts, avatar videos and voiceovers for businesses. See formats and request a sample concept.",
    path: "/services/ai-video-creation",
    jsonLd: breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "AI Video Creation", path: "/services/ai-video-creation" },
    ]),
  });

  const { data } = useCmsData<{ id: string; url: string; title: string }>(
    "media_assets",
    [],
    { filter: { kind: "video" }, orderBy: "created_at", ascending: false },
  );
  const available = data.map((v) => ({ ...v, src: v.url }));
  const videoService = useServices().find(
    (s) => s.slug === "ai-video-creation",
  );

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow">AI Video Creation</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Promotional videos that fit the way people watch
          </h1>
          <Rate slug={"ai-video-creation"} detail />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65">
            {videoService?.description}
          </p>
        </Reveal>

        <div className="mt-14">
          {available.length === 0 ? (
            <Reveal>
              <div className="flex flex-col items-center rounded-3xl border border-dashed border-white/15 bg-navy/40 px-6 py-20 text-center">
                <Video className="h-8 w-8 text-brand-400" />
                <h2 className="mt-5 font-display text-xl font-bold text-white">
                  What would your first reel look like?
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
                  Send us your product or service and the audience you want to
                  reach. We’ll suggest an opening shot, a short script and a
                  clear next step for viewers.
                </p>
                <a
                  href={waLink(
                    "Hi Syed, I'm interested in AI video creation for my business. Can you share sample videos and pricing?",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp mt-7"
                  onClick={() =>
                    trackEvent("service_enquiry", {
                      service: "ai-video-creation",
                    })
                  }
                >
                  Request a tailored video brief
                </a>
              </div>
            </Reveal>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {available.map((video) => (
                <div
                  key={video.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-navy/50"
                >
                  <div className="relative aspect-[9/16] bg-black">
                    <video
                      src={video.src as string}
                      controls
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="p-4 text-sm font-medium text-white">
                    {video.title}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Format capabilities */}
        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Play,
              title: "Instagram Reels & YouTube Shorts",
              text: "Vertical 9:16 videos built for feeds, with hooks in the first seconds.",
            },
            {
              icon: Volume2,
              title: "AI Voiceovers & Multilingual",
              text: "Professional narration in English, Hindi, Telugu and more.",
            },
            {
              icon: Maximize2,
              title: "Full Production Handling",
              text: "Scripts, visuals, captions, music and editing — delivered ready to post.",
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 60}>
                <div className="h-full rounded-2xl border border-white/10 bg-navy/50 p-6">
                  <Icon className="h-5 w-5 text-brand-400" />
                  <h2 className="mt-4 font-display text-base font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-16 rounded-3xl border border-brand-400/30 bg-gradient-to-br from-brand-500/15 to-violet-500/10 p-8 text-center sm:p-12">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Discuss a video production programme
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-white/65">
              Share your brand, audience and campaign objectives. We will propose a creative direction and production scope aligned with your requirements.
            </p>
            <a
              href={waLink(
                "Hi Syed, I visited Arhan Digital and I'm interested in AI video creation for my business. Could you share more details and pricing?",
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp mt-7"
              onClick={() =>
                trackEvent("service_enquiry", {
                  service: "ai-video-creation",
                  channel: "whatsapp",
                })
              }
            >
              Start on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
