import { readFileSync, writeFileSync, mkdirSync, renameSync } from "node:fs";
import { createServer } from "vite";
const html = readFileSync("dist/index.html", "utf8");
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
function page(path, title, description, body) {
  const dir = "dist/" + path;
  mkdirSync(dir, { recursive: true });
  const url = "https://arhan-digital.vercel.app/" + path;
  const out = html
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
for (const [slug, name, title, q, flow, staff, metric] of JSON.parse(
  readFileSync("src/data/industries.json", "utf8"),
)) {
  page(
    "industries/" + slug,
    name + " in Hyderabad | Digital Marketing & Automation | Arhan Digital",
    title + ". " + flow,
    "<h1>" +
      escape(title) +
      "</h1>" +
      [q, flow, staff, metric].map((x) => "<p>" + escape(x) + "</p>").join(""),
  );
}
for (const file of ["restaurantGuide", "agencyGuide"]) {
const guide = JSON.parse(readFileSync("src/data/" + file + ".json", "utf8"));
page(
  "blog/" + guide.slug,
  guide.seoTitle || guide.title + " | Arhan Digital Blog",
  guide.metaDescription,
  "<h1>" +
    escape(guide.title) +
    "</h1>" +
    guide.sections
      .map(
        (s) =>
          "<h2>" +
          escape(s.heading) +
          "</h2>" +
          s.body.map((p) => "<p>" + escape(p) + "</p>").join(""),
      )
      .join(""),
);
}
page("services/paid-advertising", "Google Ads & Meta Ads in Hyderabad | Arhan Digital",
  "Reach customers with Google Search and click-to-WhatsApp ads on Facebook and Instagram. Track clicks, enquiries and cost per lead.",
  "<h1>Google Ads & Meta Ads</h1><p>Want more room enquiries for quiet weekdays? We plan Google Search or Meta ads around your offer, write the ads and help you track enquiries. You approve the campaign and budget before launch. Ad spend is separate from our fee.</p><h2>What you receive</h2><ul><li>Campaign plan with audience, offer and proposed spend</li><li>Ad copy and a clear route to a call, form or chat</li><li>Report covering spend, clicks, click-through rate and measurable leads</li></ul>");
// Prerender every other sitemap page so each has its own title, canonical and text.
const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom", optimizeDeps: { noDiscovery: true, include: [] } });
const { SERVICES } = await vite.ssrLoadModule("/src/data/services.ts");
const { ARTICLES } = await vite.ssrLoadModule("/src/data/articles.ts");
await vite.close();
const p = (x) => "<p>" + escape(x) + "</p>";
const list = (heading, items) =>
  items?.length ? "<h2>" + heading + "</h2><ul>" + items.map((x) => "<li>" + escape(x) + "</li>").join("") + "</ul>" : "";
const link = (href, text) => '<li><a href="' + href + '">' + escape(text) + "</a></li>";
const serviceLinks = "<ul>" + link("/services/paid-advertising", "Google Ads and Meta ads") +
  SERVICES.map((s) => link("/services/" + s.slug, s.name)).join("") + "</ul>";
const articleLinks = "<ul>" + ARTICLES.map((a) => link("/blog/" + a.slug, a.title)).join("") + "</ul>";
// Keep these titles and descriptions the same as each page's useSeo() call.
const seo = {
  "whatsapp-automation": ["WhatsApp Automation in Hyderabad | Arhan Digital", "Set up WhatsApp replies and booking enquiries for Hyderabad cafés, restaurants and hotels. Try Arhan Digital’s interactive demo."],
  "workflow-automation": ["Marketing Automation Agency in Hyderabad | Arhan Digital", "Connect website enquiries, WhatsApp and Google Sheets. Arhan Digital helps Hyderabad businesses assign leads and track follow-ups."],
  "reviewqr": ["ReviewQR — QR Customer Feedback System | Arhan Digital", "Collect customer feedback with a QR code and understand customer experiences through a private business dashboard. Try the ReviewQR live demo with sample data."],
  "ai-video-creation": ["AI Video Creation — Reels, Shorts & Promotional Videos | Arhan Digital", "AI-assisted promotional videos, Instagram reels, YouTube shorts, avatar videos and voiceovers for businesses. See formats and request a sample concept."],
};
for (const s of SERVICES) {
  const [title, description] = seo[s.slug] || [s.name + " in Hyderabad | Arhan Digital", s.description];
  page("services/" + s.slug, title, description,
    "<h1>" + escape(s.name) + "</h1>" + p(s.longDescription) + list("Features", s.features) +
    list("Benefits", s.benefits) + list("What you receive", s.deliverables) +
    (s.faqs || []).map((f) => "<h2>" + escape(f.question) + "</h2>" + p(f.answer)).join(""));
}
for (const a of ARTICLES)
  page("blog/" + a.slug, a.seoTitle || a.title + " | Arhan Digital Blog", a.metaDescription,
    "<h1>" + escape(a.title) + "</h1>" + a.sections.map((x) => "<h2>" + escape(x.heading) + "</h2>" + x.body.map(p).join("")).join(""));
for (const [path, title, description, extra] of [
  ["services", "Digital Marketing Services in Hyderabad | Arhan Digital", "Google Ads, Meta ads, WhatsApp and Instagram automation, website development, SEO, digital marketing, AI video creation, workflow automation and ReviewQR — explore all Arhan Digital services.", serviceLinks],
  ["about", "About Arhan Digital — Founder Syed Abdul Rahman | Hyderabad", "Meet Syed Abdul Rahman, founder of Arhan Digital — a Hyderabad-based agency for website development, automation, SEO and AI-powered content for businesses worldwide."],
  ["contact", "Contact Arhan Digital — Get a Free 5-Minute Demo | Hyderabad", "Tell us what your business needs — WhatsApp automation, website, SEO or AI videos — and get a free 5-minute demonstration from Arhan Digital, Hyderabad.", p("Phone and WhatsApp: +91 63052 76876. Email: abdularhan7416@gmail.com. Hyderabad, Telangana.")],
  ["portfolio", "Our Work — Websites, Automation & SaaS Projects | Arhan Digital", "Explore real websites and products built by Arhan Digital: restaurant, hotel, gym, salon and legal websites plus ReviewQR, our own customer feedback SaaS."],
  ["blog", "Blog — Automation, Websites & Marketing Insights | Arhan Digital", "Practical guides on WhatsApp automation, Instagram DM automation, AI videos, local SEO, business websites and customer feedback for small businesses.", articleLinks],
  ["privacy-policy", "Privacy Policy | Arhan Digital", "How Arhan Digital collects, uses and protects the information you share through our website and forms."],
  ["terms", "Terms and Conditions | Arhan Digital", "Terms of service for using the Arhan Digital website and engaging our digital services."],
])
  page(path, title, description, "<h1>" + escape(title.split(/ [|—] /)[0]) + "</h1>" + p(description) + (extra || ""));
 // Keep the shared SPA fallback route-neutral. Only the homepage gets this copy.
page("", "Digital Marketing Agency in Hyderabad | Arhan Digital", "Arhan Digital helps hotels, resorts and local businesses get enquiries through Google Ads, Meta ads, local SEO, websites and WhatsApp automation in Hyderabad.",
  '<h1>Digital marketing agency in Hyderabad</h1><p>Arhan Digital helps hotels, resorts and local businesses get enquiries through Google Ads, Meta ads, local SEO, websites and WhatsApp automation in Hyderabad.</p>' +
  '<p><a href="/services/paid-advertising">Google Ads and Meta ads</a> · <a href="/services/seo-digital-marketing">Local SEO</a> · <a href="/services/whatsapp-automation">WhatsApp automation</a> · <a href="/services/workflow-automation">Workflow automation</a></p>' +
  '<p><a href="/blog/choosing-digital-marketing-agency-india">How to choose a digital marketing agency in India</a></p>' +
  '<p><a href="/services">All services</a> · <a href="/portfolio">Our work</a> · <a href="/about">About</a> · <a href="/blog">Blog</a></p>');
writeFileSync("dist/spa.html", html);
if (process.env.VERCEL === "1")
  renameSync("dist/sitemap.xml", "dist/sitemap-fallback.xml");
