import { readFileSync, writeFileSync, mkdirSync, renameSync } from "node:fs";
import { loadEnv, createServer } from "vite";
const html = readFileSync("dist/index.html", "utf8");
const escape = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("$", "&#36;");
const generated = new Set();
function page(path, title, description, body) {
  if (generated.has(path)) throw Error("Duplicate page " + path);
  generated.add(path);
  const dir = "dist/" + path;
  mkdirSync(dir, { recursive: true });
  const url = "https://arhan-digital.vercel.app/" + path;
  const out = html
    .replace('property="og:type" content="website"', path.startsWith("blog/") ? 'property="og:type" content="article"' : 'property="og:type" content="website"')
    .replace(/<title>.*?<\/title>/, "<title>" + escape(title) + "</title>")
    .replace(
      /<meta\s+(name="description"|property="og:description")\s+content="[^"]*"\s*\/?>/g,
      '<meta $1 content="' + escape(description) + '">',
    )
    .replace(
      /<meta property="og:title"[^>]*>/,
      '<meta property="og:title" content="' + escape(title) + '">',
    )
    .replace(
      "</head>",
      '<link rel="canonical" href="' +
        url +
        '"><meta property="og:url" content="' +
        url +
        '"></head>',
    )
    .replace(
      '<div id="root"></div>',
      '<div id="root"><main class="container-shell py-20 text-white"><a href="/">Arhan Digital</a>' +
        body +
        '<a href="/contact">Request a tailored proposal</a></main></div>',
    );
  writeFileSync(dir + "/index.html", out);
}
const industries = JSON.parse(readFileSync("src/data/industries.json", "utf8"));
for (const [slug, name, title, q, flow, staff, metric, service, serviceLabel = "Explore this service"] of industries) {
  page(
    "industries/" + slug,
    "Digital Growth & Automation for " + name + " | Arhan Digital",
    title + ". " + flow,
    "<h1>" +
      escape(title) +
      "</h1>" +
      [q, flow, staff, metric].map((x) => "<p>" + escape(x) + "</p>").join("") +
      '<p><a href="/services/' + service + '">' + escape(serviceLabel) + '</a></p>',
  );
}
// Load the canonical bundled article catalogue through Vite so every
// published article in the React app is also available to the prerenderer.
const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom", optimizeDeps: { noDiscovery: true, include: [] } });
const { ARTICLES: bundledArticles } = await vite.ssrLoadModule("/src/data/articles.ts");
const ARTICLES = [
  ...bundledArticles,
  JSON.parse(readFileSync("src/data/agencyGuide.json", "utf8")),
];
const env = loadEnv("production", process.cwd(), "VITE_SUPABASE_");
if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_PUBLISHABLE_KEY) {
  try {
    const url = new URL("/rest/v1/blog_posts", env.VITE_SUPABASE_URL);
    if (url.protocol !== "https:" || !url.hostname.endsWith(".supabase.co")) throw Error();
    url.searchParams.set("select", "slug,title,seo_title,meta_description,content,published_at");
    url.searchParams.set("published", "eq.true");
    url.searchParams.set("order", "published_at.desc");
    const response = await fetch(url, {headers: {apikey: env.VITE_SUPABASE_PUBLISHABLE_KEY}, signal: AbortSignal.timeout(5000)});
    if (!response.ok) throw Error();
    const legacyEditorialSlugs = new Set(["hyderabad-restaurant-local-seo-whatsapp-bookings", "google-business-profile-optimization-hyderabad", "qr-feedback-systems", "whatsapp-automation-restaurants", "local-business-website", "instagram-dm-automation-leads", "ai-videos-promote-business"]);
    for (const post of await response.json()) {
      if (legacyEditorialSlugs.has(post.slug)) continue;
      if (!post.title || !post.slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug) ||
          (post.published_at && !(Date.parse(post.published_at) <= Date.now())) ||
          ARTICLES.some(a => a.slug === post.slug) || !Array.isArray(post.content) ||
          !post.content.every(section => Array.isArray(section?.body))) continue;
      ARTICLES.push({slug:post.slug, title:post.title, seoTitle:post.seo_title,
        metaDescription:post.meta_description || post.title, date:post.published_at, sections:post.content});
    }
  } catch {
    console.warn("CMS unavailable during build. Dynamic blog routes remain available.");
  }
}
ARTICLES.sort((a, b) => (Date.parse(b.date || "") || 0) - (Date.parse(a.date || "") || 0));
// Prerender every other sitemap page so each has its own title, canonical and text.
const { SERVICES } = await vite.ssrLoadModule("/src/data/services.ts");
const { ARTICLES: STATIC_ARTICLES } = await vite.ssrLoadModule("/src/data/articles.ts");
const { terms } = await vite.ssrLoadModule("/src/data/pricing.ts");

await vite.close();
for (const article of STATIC_ARTICLES) {
  if (!ARTICLES.some((existing) => existing.slug === article.slug)) ARTICLES.push(article);
}
const p = (x) => "<p>" + escape(x) + "</p>";
const list = (heading, items) =>
  items?.length ? "<h2>" + heading + "</h2><ul>" + items.map((x) => "<li>" + escape(x) + "</li>").join("") + "</ul>" : "";
const link = (href, text) => '<li><a href="' + href + '">' + escape(text) + "</a></li>";
const serviceLinks = "<ul>" +
  SERVICES.filter((s) => s.slug !== "reviewqr").map((s) => link("/services/" + s.slug, s.name)).join("") + "</ul>";
const articleLinks = "<ul>" + ARTICLES.map((a) => link("/blog/" + a.slug, a.title)).join("") + "</ul>";
// Keep these titles and descriptions the same as each page's useSeo() call.
const seo = {
  "whatsapp-automation": ["WhatsApp Business Automation for Sales & Support | Arhan Digital", "Structure WhatsApp enquiries, qualification, routing and CRM handover for sales, support and multi-location business teams."],
  "workflow-automation": ["AI & Business Workflow Automation | Arhan Digital", "Connect CRM, Google Sheets, Gmail, WhatsApp and business tools with AI-assisted workflows, routing, reminders and reporting."],
  "ai-video-creation": ["AI Video & Creative Production for Brands | Arhan Digital", "AI-assisted promotional video, explainers, voiceovers, Canva design systems and channel-ready campaign creative."],
};
const serviceSeo = JSON.parse(readFileSync("src/data/serviceSeo.json", "utf8"));
for (const s of SERVICES.filter((s) => s.slug !== "reviewqr")) {
  const targeted = serviceSeo[s.slug];
  const [title, description] = targeted ? [targeted.title, targeted.description] : seo[s.slug] || [s.name + " | Arhan Digital", s.description];
  const heading = targeted?.heading || s.name;
  const targetedBody = targeted ? "<h2>" + escape(targeted.localHeading) + "</h2>" + targeted.paragraphs.map(p).join("") + "<ul>" + targeted.links.map(([href, label]) => link(href, label)).join("") + "</ul>" : "";
  page("services/" + s.slug, title, description,
    "<h1>" + escape(heading) + "</h1>" + p(s.longDescription) + targetedBody + list("Features", s.features) +
    list("Benefits", s.benefits) + list("Who is this for?", s.useCases) + list("What you receive", s.deliverables) +
    (s.faqs || []).map((f) => "<h2>" + escape(f.question) + "</h2>" + p(f.answer)).join(""));
}
for (const a of ARTICLES)
  page("blog/" + a.slug, a.seoTitle || a.title + " | Arhan Digital Blog", a.metaDescription,
    "<h1>" + escape(a.title) + "</h1>" + a.sections.map((x) => "<h2>" + escape(x.heading) + "</h2>" + x.body.map(p).join("")).join(""));
for (const [path, title, description, extra] of [
  ["services", "Digital Growth, CRM & AI Automation Services | Arhan Digital", "Explore corporate digital experiences, custom CRM and dashboards, AI workflow automation, search strategy, performance marketing and connected customer journeys.", serviceLinks + p("Every engagement is scoped through discovery and a written proposal covering objectives, deliverables, dependencies, milestones, responsibilities and investment.")],
  ["about", "About Arhan Digital — Digital Growth & Automation", "Meet Arhan Digital, a Hyderabad-based digital growth and automation partner for organisations across India and other markets."],
  ["contact", "Plan a Digital Growth Project | Arhan Digital", "Share your business goals, digital systems and delivery requirements. Request a scoped proposal from Arhan Digital.", p("Phone and WhatsApp: +91 63052 76876. Email: abdularhan7416@gmail.com. Hyderabad, Telangana.")],
  ["portfolio", "Selected Digital Builds & Product Work | Arhan Digital", "Review selected hospitality digital-experience demonstrations from Arhan Digital. Examples show design and development capabilities and are not presented as enterprise case studies."],
  ["blog", "Insights — Digital Growth, SEO & Automation | Arhan Digital", "Practical insights on CRM, business automation, technical SEO, performance marketing, email, WhatsApp and creative operations.", articleLinks],
  ["privacy-policy", "Privacy Policy | Arhan Digital", "How Arhan Digital collects, uses and protects the information you share through our website and forms."],
  ["terms", "Terms and Conditions | Arhan Digital", "Terms of service for using the Arhan Digital website and engaging our digital services."],
])
  page(path, title, description, "<h1>" + escape(title.split(/ [|—] /)[0]) + "</h1>" + p(description) + (extra || "") + (path==="terms"?p(terms):""));
const hyderabad = JSON.parse(readFileSync("src/data/hyderabad.json", "utf8"));
page("digital-marketing-agency-hyderabad", hyderabad.title, hyderabad.description,
  "<h1>" + escape(hyderabad.heading) + "</h1>" + p(hyderabad.intro) +
  "<h2>Digital growth capabilities</h2>" + hyderabad.services.map(([name, body, href]) => "<h3>" + escape(name) + "</h3>" + p(body) + '<a href="' + href + '">Explore service</a>').join("") +
  "<h2>Industries</h2><ul>" + hyderabad.sectors.map(x => "<li>" + escape(x) + "</li>").join("") + "</ul>" +
  "<h2>How we work</h2>" + hyderabad.process.map(([name, body]) => "<h3>" + escape(name) + "</h3>" + p(body)).join("") +
  "<h2>Frequently asked questions</h2>" + hyderabad.faqs.map(([q, a]) => "<h3>" + escape(q) + "</h3>" + p(a)).join("") +
  '<a href="/contact">Request a project discussion</a>');
const india = JSON.parse(readFileSync("src/data/india.json", "utf8"));
page(india.path.slice(1), india.title, india.description,
  "<h1>" + escape(india.heading) + "</h1>" + p(india.intro) +
  india.choices.map(([goal, name, body, href]) => "<h2>" + escape(goal) + "</h2>" + p(body) +
    '<a href="' + href + '">' + escape(name) + '</a>').join("") +
  "<h2>Illustrative operating workflow</h2>" + p(india.example) +
  "<h2>Working with us from another city</h2>" + p(india.handoff) +
  '<a href="/blog/choosing-digital-marketing-agency-india">Compare agency proposals</a>');
// Keep the shared SPA fallback route-neutral. The homepage copy mirrors the enterprise positioning.
page("", "Digital Marketing & Technology Agency in Hyderabad | Arhan Digital", "Hyderabad-based digital marketing and technology partner for SEO, corporate websites, Google Ads, custom CRM dashboards and AI workflow automation for growing organisations.",
  '<h1>Digital marketing and technology solutions for established organisations.</h1><p>Based in Hyderabad, Arhan Digital helps organisations improve search visibility, build corporate websites, connect CRM and customer operations, and implement practical AI workflow automation.</p><p><a href="/digital-marketing-agency-hyderabad">Digital marketing agency in Hyderabad</a> · <a href="/digital-marketing-agency-india">Digital growth partner across India</a></p>' +
  '<p><a href="/services/website-development">Websites</a> · <a href="/services/crm-dashboard-development">Custom CRM dashboards</a> · <a href="/services/workflow-automation">AI workflow automation</a> · <a href="/services/seo-digital-marketing">SEO</a> · <a href="/services/paid-advertising">Performance marketing</a></p>' +
  "<h2>Engagement approach</h2>" + p("Every engagement is scoped around organisational priorities, existing systems, delivery complexity and agreed outcomes. Investment is documented in a tailored proposal.") +
  "<h2>Connected digital capabilities</h2>" + serviceLinks +
  '<h2>Built for complex, multi-team organisations</h2><p>Real estate developers, hospitality groups, retail and ecommerce brands, healthcare networks, education providers, manufacturers, professional services and technology companies.</p>' +
  '<p><a href="/industries/real-estate">Real estate</a> · <a href="/industries/hotels">Hospitality groups</a> · <a href="/industries/manufacturing">Manufacturing and B2B</a> · <a href="/industries/technology-saas">Technology and SaaS</a></p>' +
  '<p><a href="/services">All services</a> · <a href="/portfolio">Selected work</a> · <a href="/about">About</a> · <a href="/blog">Insights</a> · <a href="/contact">Request a proposal</a></p>');
for (const [, url] of readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
  if (!generated.has(new URL(url).pathname.slice(1))) throw Error("Missing HTML for " + url);
}
writeFileSync("dist/spa.html", html);
if (process.env.VERCEL === "1")
  renameSync("dist/sitemap.xml", "dist/sitemap-fallback.xml");
