import agencyGuide from "@/data/agencyGuide.json";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  MessageCircle,
  User,
} from "lucide-react";
import { ARTICLES, type Article } from "@/data/articles";
import { supabase } from "@/lib/supabaseClient";
import { Reveal } from "@/components/Reveal";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";
import { waLink } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";

interface CmsSection {
  id: string;
  heading: string;
  body: string[];
}

interface CmsPost {
  id: string;
  slug: string;
  title: string;
  seo_title?:string; meta_description: string;
  category: string;
  excerpt: string;
  content: CmsSection[];
  author: string;
  reading_time: string;
  cover_image: string | null;
  published_at: string | null;
}

function cmsToArticle(post: CmsPost): Article {
  return {
    slug: post.slug,
    title: post.title, seoTitle:post.seo_title,
    metaDescription: post.meta_description,
    category: post.category,
    date:
      (post.published_at ?? "").slice(0, 10) ||
      new Date().toISOString().slice(0, 10),
    readingTime: post.reading_time,
    author: post.author,
    excerpt: post.excerpt,
    coverImage: post.cover_image,
    sections: post.content ?? [],
    related: [],
  };
}

async function loadArticle(slug: string): Promise<Article | null> {
  const legacyEditorialSlugs = new Set(["hyderabad-restaurant-local-seo-whatsapp-bookings", "google-business-profile-optimization-hyderabad", "qr-feedback-systems", "whatsapp-automation-restaurants", "local-business-website", "instagram-dm-automation-leads", "ai-videos-promote-business"]);
  if (legacyEditorialSlugs.has(slug)) return null;
  if (slug === agencyGuide.slug) return agencyGuide;
  const staticArticle = ARTICLES.find(article => article.slug === slug);
  if (staticArticle) return staticArticle;
  if (supabase) {
    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .or("published_at.is.null,published_at.lte."+new Date().toISOString())
      .maybeSingle();
    if (data) {
      const post = data as CmsPost;
      if (/digital marketing cost in hyderabad|local business|restaurant|salon|cafe|gym/i.test(post.title)) return null;
      return cmsToArticle(post);
    }
  }
  return null;
}

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null | "loading">("loading");

  useEffect(() => {
    let active = true;
    setArticle("loading");
    loadArticle(slug ?? "").then((result) => {
      if (active) setArticle(result);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  useSeo({
    title:
      article && article !== "loading"
        ? article.seoTitle || `${article.title} | Arhan Digital Blog`
        : "Article | Arhan Digital",
    description:
      article && article !== "loading"
        ? article.metaDescription
        : "Arhan Digital blog",
    path: `/blog/${slug ?? ""}`,
    type: "article",
    noIndex: article === null,
    jsonLd:
      article && article !== "loading"
        ? [
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: article.title, path: `/blog/${article.slug}` },
            ]),
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: article.title,
              description: article.metaDescription,
              datePublished: article.date,
              author: { "@type": article.author === "Arhan Digital" ? "Organization" : "Person", name: article.author },
              publisher: { "@type": "Organization", name: "Arhan Digital" },
            },
          ]
        : undefined,
  });

  if (article === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-brand-400" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container-shell pt-40 pb-24 text-center">
        <h1 className="font-display text-3xl font-bold text-white">
          Article not found
        </h1>
        <Link to="/blog" className="btn-primary mt-8">
          Back to Blog
        </Link>
      </div>
    );
  }

  const relatedArticles = ARTICLES.filter(
    (a) => article.related.includes(a.slug) && a.slug !== article.slug,
  );

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <article className="container-shell">
        <Reveal>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-white/55 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All articles
          </Link>

          <div className="mt-8 flex max-w-3xl flex-col">
            <span className="w-fit rounded-full bg-brand-500/15 px-3 py-1 text-[11px] font-semibold text-brand-300">
              {article.category}
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              {article.title}
            </h1>
            {article.coverImage && (
              <img
                className="mt-6 w-full rounded-2xl"
                src={article.coverImage}
                alt={article.title}
              />
            )}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-white/50">
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                {article.author}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                {new Date(article.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {article.readingTime}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_280px]">
          {/* Body */}
          <div className="max-w-3xl">
            {article.sections.map((section) => (
              <section
                key={section.id}
                aria-labelledby={section.id}
                className="mb-10"
              >
                <h2
                  id={section.id}
                  className="font-display text-xl font-bold text-white sm:text-2xl"
                >
                  {section.heading}
                </h2>
                {section.body.map((para, i) => (
                  <p
                    key={i}
                    className="mt-4 text-[15px] leading-relaxed text-white/70"
                  >
                    {para}
                  </p>
                ))}
              </section>
            ))}

            {article.slug === agencyGuide.slug && (
              <p className="text-brand-300 underline-offset-4">
                <Link className="underline" to="/services">Explore our capabilities</Link> ·{" "}
                <Link className="underline" to="/industries/real-estate">Industry solutions</Link> ·{" "}
                <Link className="underline" to="/digital-marketing-agency-india">Our approach across India</Link>
              </p>
            )}
            {/* Contact CTA */}
            <div className="rounded-2xl border border-brand-400/30 bg-gradient-to-br from-brand-500/15 to-violet-500/10 p-7">
              <h2 className="font-display text-xl font-bold text-white">
                Planning a similar initiative?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Arhan Digital works with organisations on digital platforms, connected business systems and growth programmes. Share your requirements and request a tailored proposal.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary !py-2.5 text-xs">
                  Request a Proposal
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary !py-2.5 text-xs"
                  onClick={() =>
                    trackEvent("whatsapp_click", { location: "blog_cta" })
                  }
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Speak with our team
                </a>
              </div>
            </div>
          </div>

          {/* Sidebar: TOC + related */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav
              aria-label="Table of contents"
              className="rounded-2xl border border-white/10 bg-navy/50 p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                Table of Contents
              </p>
              <ul className="mt-3 space-y-2">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-sm text-white/60 transition hover:text-white"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {relatedArticles.length > 0 && (
              <div className="mt-5 rounded-2xl border border-white/10 bg-navy/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                  Related Articles
                </p>
                <ul className="mt-3 space-y-3">
                  {relatedArticles.map((rel) => (
                    <li key={rel.slug}>
                      <Link to={`/blog/${rel.slug}`} className="group block">
                        <span className="text-sm font-medium text-white/75 group-hover:text-white">
                          {rel.title}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-white/40">
                          {rel.category}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </article>
    </div>
  );
}
