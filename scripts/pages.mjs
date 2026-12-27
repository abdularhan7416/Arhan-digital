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
    .replace("</head>", path === "" ? '<link rel="preload" as="image" href="/temple-preview.webp" fetchpriority="high"></head>' : "</head>")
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
        '<a href="/contact">Request a free demo</a></main></div>',
    );
  writeFileSync(dir + "/index.html", out);
}
const industries = JSON.parse(readFileSync("src/data/industries.json", "utf8"));
for (const [slug, name, title, q, flow, staff, metric, service, serviceLabel = "Explore this service"] of industries) {
  page(
    "industries/" + slug,
    "Digital Marketing for " + name + " in Hyderabad | Arhan Digital",
    title + ". " + flow,
    "<h1>" +
      escape(title) +
      "</h1>" +
      [q, flow, staff, metric].map((x) => "<p>" + escape(x) + "</p>").join("") +
      '<p><a href="/services/' + service + '">' + escape(serviceLabel) + '</a></p>',
  );
}
// Only include bundled guides and public CMS content available to the reader.
const ARTICLES = ["agencyGuide", "restaurantGuide"].map(file =>
  JSON.parse(readFileSync("src/data/" + file + ".json", "utf8")));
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
    for (const post of await response.json()) {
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
const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom", optimizeDeps: { noDiscovery: true, include: [] } });
const { SERVICES } = await vite.ssrLoadModule("/src/data/services.ts");
const { rates, price, terms, packages, inr } = await vite.ssrLoadModule("/src/data/pricing.ts");
await vite.close();
const p = (x) => "<p>" + escape(x) + "</p>";
const list = (heading, items) =>
  items?.length ? "<h2>" + heading + "</h2><ul>" + items.map((x) => "<li>" + escape(x) + "</li>").join("") + "</ul>" : "";
const link = (href, text) => '<li><a href="' + href + '">' + escape(text) + "</a></li>";
const serviceLinks = "<ul>" +
  SERVICES.map((s) => link("/services/" + s.slug, s.name)).join("") + "</ul>";
const articleLinks = "<ul>" + ARTICLES.map((a) => link("/blog/" + a.slug, a.title)).join("") + "</ul>";
// Keep these titles and descriptions the same as each page's useSeo() call.
const seo = {
  "whatsapp-automation": ["WhatsApp Automation in Hyderabad | Arhan Digital", "Set up WhatsApp replies and booking enquiries for Hyderabad cafés, restaurants and hotels. Try Arhan Digital’s interactive demo."],
  "workflow-automation": ["Marketing Automation Agency in Hyderabad | Arhan Digital", "Connect website enquiries, WhatsApp and Google Sheets. Arhan Digital helps Hyderabad businesses assign leads and track follow-ups."],
  "ai-video-creation": ["AI Video Creation — Reels, Shorts & Promotional Videos | Arhan Digital", "AI-assisted promotional videos, Instagram reels, YouTube shorts, avatar videos and voiceovers for businesses. See formats and request a sample concept."],
};
const serviceSeo = JSON.parse(readFileSync("src/data/serviceSeo.json", "utf8"));
for (const s of SERVICES) {
  const targeted = serviceSeo[s.slug];
  const [title, description] = targeted ? [targeted.title, targeted.description] : seo[s.slug] || [s.name + " in Hyderabad | Arhan Digital", s.description];
  const heading = targeted?.heading || (s.slug === "whatsapp-automation" ? "WhatsApp Automation in Hyderabad" : s.slug === "workflow-automation" ? "Marketing automation for Hyderabad businesses" : s.name);
  const targetedBody = targeted ? "<h2>" + escape(targeted.localHeading) + "</h2>" + targeted.paragraphs.map(p).join("") + "<ul>" + targeted.links.map(([href, label]) => link(href, label)).join("") + "</ul>" : "";
  page("services/" + s.slug, title, description,
    "<h1>" + escape(heading) + "</h1>" + rates.filter(r=>r[0]===s.slug).map(([,name,amount,unit,scope])=>p(name+" from "+price(amount,unit)+". "+scope)).join("") + p(s.longDescription) + (s.slug === "workflow-automation" ? p("For example, a hotel can send a room enquiry from its website to Google Sheets, alert reception and mark the request as confirmed only after staff check availability.") : "") + targetedBody + (s.slug === "whatsapp-automation" ? '<p><a href="/blog/hyderabad-restaurant-local-seo-whatsapp-bookings">Read the restaurant local SEO and WhatsApp guide</a></p>' : "") + list("Features", s.features) +
    list("Benefits", s.benefits) + list("Who is this for?", s.useCases) + list("What you receive", s.deliverables) +
    (s.faqs || []).map((f) => "<h2>" + escape(f.question) + "</h2>" + p(f.answer)).join(""));
}
for (const a of ARTICLES)
  page("blog/" + a.slug, a.seoTitle || a.title + " | Arhan Digital Blog", a.metaDescription,
    "<h1>" + escape(a.title) + "</h1>" + a.sections.map((x) => "<h2>" + escape(x.heading) + "</h2>" + x.body.map(p).join("")).join(""));
for (const [path, title, description, extra] of [
  ["services", "Digital Marketing Services in Hyderabad | Arhan Digital", "Google Ads, Meta ads, WhatsApp and Instagram automation, website development, SEO, digital marketing, AI video creation, workflow automation and ReviewQR — explore all Arhan Digital services.", serviceLinks + p(terms) + rates.map(([,name,amount,unit])=>p(name+" from "+price(amount,unit))).join("")],
  ["about", "About Arhan Digital — Founder Syed Abdul Rahman | Hyderabad", "Meet Syed Abdul Rahman, founder of Arhan Digital — a Hyderabad-based agency for website development, automation, SEO and AI-powered content for businesses worldwide."],
  ["contact", "Contact Arhan Digital — Get a Free 5-Minute Demo | Hyderabad", "Tell us what your business needs — WhatsApp automation, website, SEO or AI videos — and get a free 5-minute demonstration from Arhan Digital, Hyderabad.", p("Phone and WhatsApp: +91 63052 76876. Email: abdularhan7416@gmail.com. Hyderabad, Telangana.")],
  ["portfolio", "Our Work — Websites, Automation & SaaS Projects | Arhan Digital", "Explore real websites and products built by Arhan Digital: restaurant, hotel, gym, salon and legal websites plus ReviewQR, our own customer feedback SaaS."],
  ["blog", "Blog — Automation, Websites & Marketing Insights | Arhan Digital", "Practical guides on WhatsApp automation, Instagram DM automation, AI videos, local SEO, business websites and customer feedback for small businesses.", articleLinks],
  ["privacy-policy", "Privacy Policy | Arhan Digital", "How Arhan Digital collects, uses and protects the information you share through our website and forms."],
  ["terms", "Terms and Conditions | Arhan Digital", "Terms of service for using the Arhan Digital website and engaging our digital services."],
])
  page(path, title, description, "<h1>" + escape(title.split(/ [|—] /)[0]) + "</h1>" + p(description) + (extra || "") + (path==="terms"?p(terms):""));
const india = JSON.parse(readFileSync("src/data/india.json", "utf8"));
page(india.path.slice(1), india.title, india.description,
  "<h1>" + escape(india.heading) + "</h1>" + p(india.intro) +
  india.choices.map(([goal, name, body, href]) => "<h2>" + escape(goal) + "</h2>" + p(body) +
    '<a href="' + href + '">' + escape(name) + '</a>').join("") +
  "<h2>Cost per enquiry and booking calculator</h2>" + p(india.example) +
  "<h2>Working with us from another city</h2>" + p(india.handoff) +
  '<a href="/blog/choosing-digital-marketing-agency-india">Compare agency proposals</a>');
// Keep the shared SPA fallback route-neutral. Only the homepage gets this copy.
page("", "Digital Marketing Agency in Hyderabad | Arhan Digital", "Arhan Digital helps hotels, resorts and local businesses get enquiries through Google Ads, Meta ads, local SEO, websites and WhatsApp automation in Hyderabad.",
  '<h1>Digital marketing agency in Hyderabad</h1><p>Arhan Digital helps hotels, resorts and local businesses get enquiries through Google Ads, Meta ads, local SEO, websites and WhatsApp automation in Hyderabad.</p>' +
  '<p><a href="/services/paid-advertising">Google Ads and Meta ads</a> · <a href="/services/seo-digital-marketing">Local SEO</a> · <a href="/services/whatsapp-automation">WhatsApp automation</a> · <a href="/services/workflow-automation">Workflow automation</a></p>' +
  "<h2>Service packages</h2>" + Object.entries(packages).map(([name,fee])=>p(name+" from "+inr(fee*100))).join("") + p(terms) +
  '<h2>How do you choose the best digital marketing agency in Hyderabad?</h2><p>Give each agency the same test. A guest searches for a hotel near HITEC City and asks about early check-in. Can they find the policy, send their dates and reach reception on a phone? Ask the agency to show each step and explain how it counts confirmed stays separately from WhatsApp clicks.</p><p>When comparing a digital marketing company in Hyderabad, ask for a practical audit: which page is hard to find in Google, where mobile visitors struggle to enquire, and how you can track the enquiries you receive.</p>' +
  '<p><a href="/industries/hotels">Hotel enquiry example</a> · <a href="/digital-marketing-agency-india">India services and cost calculator</a></p>' +
  '<p><a href="/blog/choosing-digital-marketing-agency-india">How to choose a digital marketing agency in India</a></p>' +
  '<p><a href="/services">All services</a> · <a href="/portfolio">Our work</a> · <a href="/about">About</a> · <a href="/blog">Blog</a></p>' +
  '<h2>Built for your kind of business</h2><ul>' + industries.map(([slug,name]) => link("/industries/" + slug, "Digital marketing for " + name + " in Hyderabad")).join("") + '</ul>' + "<h2>Explore our services</h2>" + serviceLinks);
for (const [, url] of readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
  if (!generated.has(new URL(url).pathname.slice(1))) throw Error("Missing HTML for " + url);
}
writeFileSync("dist/spa.html", html);
if (process.env.VERCEL === "1")
  renameSync("dist/sitemap.xml", "dist/sitemap-fallback.xml");
