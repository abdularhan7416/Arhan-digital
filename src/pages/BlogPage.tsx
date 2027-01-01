import agencyGuide from "@/data/agencyGuide.json";

import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock } from "lucide-react";
import { BLOG_CATEGORIES, ARTICLES, type Article } from "@/data/articles";
import { useCmsData } from "@/lib/useCmsData";
import { Reveal } from "@/components/Reveal";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";

interface CmsPost {
  id: string;
  slug: string;
  title: string;
  seo_title?: string | null;
  meta_description?: string | null;
  category: string;
  excerpt: string;
  reading_time: string;
  published_at: string | null;
  cover_image: string | null;
}

function usePublishedArticles(): { articles: Article[]; loading: boolean } {
  const { data: posts, loading } = useCmsData<CmsPost>("blog_posts", [], {
    orderBy: "published_at",
    ascending: false,
    filter: { published: true },
  });

  const legacyLocalSlugs = new Set([
    "hyderabad-restaurant-local-seo-whatsapp-bookings",
    "google-business-profile-optimization-hyderabad",
    "qr-feedback-systems",
    "what-a-good-small-business-website-includes",
    "whatsapp-automation-restaurants",
    "local-business-website",
    "instagram-dm-automation-leads",
    "ai-videos-promote-business",
  ]);
  const cmsArticles = posts
    .filter(post =>
      (!post.published_at || Date.parse(post.published_at) <= Date.now()) &&
      post.slug !== agencyGuide.slug &&
      !legacyLocalSlugs.has(post.slug) &&
      !/digital marketing cost in hyderabad|local business|restaurant|salon|cafe|gym/i.test(post.title)
    )
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      seoTitle: post.seo_title ?? undefined,
      metaDescription: post.meta_description || post.excerpt,
      category: post.category,
      date: (post.published_at ?? "").slice(0, 10) || new Date().toISOString().slice(0, 10),
      readingTime: post.reading_time,
      author: "Arhan Digital",
      excerpt: post.excerpt,
      coverImage: post.cover_image,
      sections: [],
      related: [],
    }));
  const unique = new Map<string, Article>();
  [agencyGuide as Article, ...ARTICLES, ...cmsArticles].forEach(article => unique.set(article.slug, article));
  return {
    articles: [...unique.values()].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)),
    loading,
  };
}

const CATEGORY_ACCENTS: Record<string, string> = {
  "WhatsApp Automation": "from-emerald-500 to-[#25D366]",
  "Instagram Automation": "from-pink-500 to-violet-500",
  "AI Tools": "from-brand-500 to-violet-500",
  "Local SEO": "from-amber-500 to-orange-500",
  "Customer Feedback": "from-sky-500 to-brand-500",
};

function ArticleCard({ article, index }: { article: Article; index: number }) {
  const accent =
    CATEGORY_ACCENTS[article.category] ?? "from-brand-500 to-violet-500";
  return (
    <Reveal delay={(index % 3) * 60}>
      <Link
        to={`/blog/${article.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy/50 transition hover:border-brand-400/50"
      >
        {article.coverImage ? (
          <img
            src={article.coverImage}
            alt={article.title}
            loading="lazy"
            className="h-32 w-full object-cover"
          />
        ) : (
          <div
            className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${accent}`}
          >
            <span className="px-6 text-center font-display text-lg font-bold text-white drop-shadow">
              {article.title}
            </span>
          </div>
        )}
        <div className="flex flex-1 flex-col p-5">
          <span className="w-fit rounded-full bg-brand-500/15 px-3 py-1 text-[11px] font-semibold text-brand-300">
            {article.category}
          </span>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">
            {article.excerpt}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-white/45">
            <span className="flex items-center gap-1">
              <CalendarDays className="h-3 w-3" />
              {new Date(article.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readingTime}
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function BlogPage() {
  const [category, setCategory] = useState("All");
  const { articles, loading } = usePublishedArticles();
  const filtered =
    category === "All"
      ? articles
      : articles.filter((a) => a.category === category);

  useSeo({
    title: "Blog — Automation, Websites & Marketing Insights | Arhan Digital",
    description:
      "Insights on enterprise digital experience, business automation, CRM, customer operations, search strategy and measurable growth.",
    path: "/blog",
    jsonLd: breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ]),
  });

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow">Blog</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Perspectives on connected digital business.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65">
            Research-led perspectives on digital platforms, business automation and growth operations. We focus on practical decisions, implementation considerations and measurable outcomes.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap gap-2">
            {["All", ...BLOG_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  category === cat
                    ? "border-brand-400 bg-brand-500/20 text-white"
                    : "border-white/15 text-white/60 hover:border-white/35 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {loading && filtered.length === 0 ? (
          <p className="mt-10 text-center text-sm text-white/50">
            Loading articles…
          </p>
        ) : filtered.length === 0 ? (
          <p className="mt-10 text-center text-sm text-white/50">
            No articles in this category yet.
          </p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article, i) => (
              <ArticleCard key={article.slug} article={article} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export { ArticleCard };
