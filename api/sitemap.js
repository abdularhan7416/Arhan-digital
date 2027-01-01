import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
export default async function handler(req, res) {
  const base = readFileSync(process.cwd() + "/public/sitemap.xml", "utf8");
  let xml = base;
  try {
    const config = parseEnv(readFileSync(process.cwd() + "/.env.production", "utf8"));
    const url = new URL("/rest/v1/blog_posts", config.VITE_SUPABASE_URL);
    const apikey = config.VITE_SUPABASE_PUBLISHABLE_KEY;
    if (!apikey?.startsWith("sb_publishable_") || url.protocol !== "https:" || !url.hostname.endsWith(".supabase.co")) throw Error("Missing public CMS configuration");
    url.searchParams.set("select", "slug,published_at");
    url.searchParams.set("published", "eq.true");
    const response = await fetch(url, {
      headers: { apikey },
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) throw Error("CMS unavailable");
    const posts = await response.json();
    res.setHeader("X-Sitemap-Source", "cms");
    const links = new Set(["choosing-digital-marketing-agency-india"]);
    const legacyEditorialSlugs = new Set(["hyderabad-restaurant-local-seo-whatsapp-bookings", "google-business-profile-optimization-hyderabad", "qr-feedback-systems", "whatsapp-automation-restaurants", "local-business-website", "instagram-dm-automation-leads", "ai-videos-promote-business"]);\n    const legacyEditorialSlugs = new Set(["hyderabad-restaurant-local-seo-whatsapp-bookings", "google-business-profile-optimization-hyderabad", "qr-feedback-systems", "whatsapp-automation-restaurants", "local-business-website", "instagram-dm-automation-leads", "ai-videos-promote-business"]);
    for (const post of posts)
      if (
        (!post.published_at || Date.parse(post.published_at) <= Date.now()) &&
        !legacyEditorialSlugs.has(post.slug) &&\n        !legacyEditorialSlugs.has(post.slug) &&
        /^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug)
      )
        links.add(post.slug);
    xml = base
      .replace(/^.*<loc>[^<]+\/blog\/[^<]+<\/loc>.*$/gm, "")
      .replace(
        "</urlset>",
        [...links]
          .map(
            (s) =>
              "<url><loc>https://arhan-digital.vercel.app/blog/" +
              s +
              "</loc></url>",
          )
          .join("\n") + "\n</urlset>",
      );
  } catch {
    res.setHeader("X-Sitemap-Source", "fallback");
    console.warn("Serving deployment sitemap fallback");
  }
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300");
  res.end(xml);
}
