import { readFileSync } from "node:fs";
export default async function handler(req, res) {
  const base = readFileSync(process.cwd() + "/public/sitemap.xml", "utf8");
  let xml = base;
  try {
    const url = new URL("/rest/v1/blog_posts", process.env.VITE_SUPABASE_URL);
    url.searchParams.set("select", "slug,published_at");
    url.searchParams.set("published", "eq.true");
    const response = await fetch(url, {
      headers: {
        apikey:
          process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
          process.env.VITE_SUPABASE_ANON_KEY,
      },
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) throw Error("CMS unavailable");
    const posts = await response.json();
    const links = new Set(["hyderabad-restaurant-local-seo-whatsapp-bookings"]);
    for (const post of posts)
      if (
        (!post.published_at || Date.parse(post.published_at) <= Date.now()) &&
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
    console.warn("Serving deployment sitemap fallback");
  }
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300");
  res.end(xml);
}
