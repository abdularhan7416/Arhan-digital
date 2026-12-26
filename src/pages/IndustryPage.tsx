import { Link, useParams } from "react-router-dom";
import industries from "@/data/industries.json";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";
import { demoLink } from "@/lib/demoLink";
import { trackEvent } from "@/lib/analytics";
import NotFoundPage from "./NotFoundPage";
export default function IndustryPage() {
  const { slug } = useParams();
  const item = industries.find((i) => i[0] === slug);
  return item ? <Guide item={item} /> : <NotFoundPage />;
}
function Guide({ item }: { item: string[] }) {
  const [slug, name, title, question, flow, staff, metric, service, serviceLabel = "Explore this service"] = item;
  const path = "/industries/" + slug;
  useSeo({
    title:
      "Digital Marketing for " + name + " in Hyderabad | Arhan Digital",
    description: title + ". " + flow,
    path,
    jsonLd: breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name, path },
    ]),
  });
  return (
    <article className="mx-auto max-w-4xl px-6 pb-28 pt-28 text-white">
      <p className="eyebrow">{name} · Hyderabad</p>
      <h1 className="mt-5 font-display text-4xl font-bold sm:text-6xl">
        {title}
      </h1>
      <div className="mt-6">
        <a className="inline-flex min-h-12 items-center rounded-lg bg-emerald-200 px-5 text-sm font-semibold text-emerald-950 hover:bg-emerald-100" href={demoLink(path)}
          target="_blank" rel="noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location: slug })}>
          Get a free 5-minute demo
        </a>
        <p className="mt-3 text-sm text-white/70">
          Opens WhatsApp. Review the message before sending.{" "}
          <Link className="underline" to="/privacy-policy">Privacy</Link>
        </p>
      </div>
      <p className="mt-10 border-t border-white/20 pt-7 font-serif text-2xl italic text-[#F2C993]">“{question}”</p>
      <div className="my-8 grid gap-6 sm:grid-cols-2">
        {[
          ["What visitors see", flow],
          ["What your team does", staff],
        ].map(([h, p]) => (
          <section key={h}>
            <h2 className="text-xl font-bold">{h}</h2>
            <p className="mt-3 leading-7 text-white/75">{p}</p>
          </section>
        ))}
      </div>
      <p className="mb-8 border-l-2 border-emerald-400 pl-4">
        Weekly measure · {metric}
      </p>
      <div className="flex flex-wrap items-center gap-5">
        <Link className="underline" to={"/services/" + service}>
          {serviceLabel}
        </Link>
        <Link className="underline" to="/contact">
          Request a call
        </Link>
      </div>
    </article>
  );
}
