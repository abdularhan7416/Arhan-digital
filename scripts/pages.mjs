import { readFileSync, writeFileSync, mkdirSync, renameSync } from "node:fs";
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
 // Keep the shared SPA fallback route-neutral. Only the homepage gets this copy.
page("", "Digital Marketing Agency in Hyderabad | Arhan Digital", "Arhan Digital helps hotels, resorts and local businesses get enquiries through Google Ads, Meta ads, local SEO, websites and WhatsApp automation in Hyderabad.",
  '<h1>Digital marketing agency in Hyderabad</h1><p>Arhan Digital helps hotels, resorts and local businesses get enquiries through Google Ads, Meta ads, local SEO, websites and WhatsApp automation in Hyderabad.</p>' +
  '<p><a href="/services/paid-advertising">Google Ads and Meta ads</a> · <a href="/services/seo-digital-marketing">Local SEO</a> · <a href="/services/whatsapp-automation">WhatsApp automation</a> · <a href="/services/workflow-automation">Workflow automation</a></p>' +
  '<p><a href="/blog/choosing-digital-marketing-agency-india">How to choose a digital marketing agency in India</a></p>');
writeFileSync("dist/spa.html", html);
if (process.env.VERCEL === "1")
  renameSync("dist/sitemap.xml", "dist/sitemap-fallback.xml");
