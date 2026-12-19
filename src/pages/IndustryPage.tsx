import { Link, useParams } from "react-router-dom";
import industries from "@/data/industries.json";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";
import { waLink } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";
import NotFoundPage from "./NotFoundPage";
export default function IndustryPage() {
  const { slug } = useParams();
  const item = industries.find((i) => i[0] === slug);
  return item ? <Guide item={item} /> : <NotFoundPage />;
}
function Guide({ item }: { item: string[] }) {
  const [slug, name, title, question, flow, staff, metric, service] = item;
  const path = "/industries/" + slug;
  useSeo({
    title:
      name + " in Hyderabad | Digital Marketing & Automation | Arhan Digital",
    description: title + ". " + flow,
    path,
    jsonLd: breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name, path },
    ]),
  });
  return (
    <main className="mx-auto max-w-4xl px-6 pb-28 pt-36 text-white">
      <p className="eyebrow">{name} · Hyderabad</p>
      <h1 className="mt-5 font-display text-4xl font-bold sm:text-6xl">
        {title}
      </h1>
      <p className="mt-8 rounded-2xl bg-white/10 p-6 text-xl">“{question}”</p>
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
        <a
          className="btn-whatsapp"
          onClick={() => trackEvent("whatsapp_click", { location: slug })}
          href={waLink(
            "Hi Syed, can I see the free five-minute demo for " + name + "?",
          )}
        >
          Get a free 5-minute demo
        </a>
        <Link className="underline" to={"/services/" + service}>
          Explore this service
        </Link>
        <Link className="underline" to="/contact">
          Request a call
        </Link>
      </div>
    </main>
  );
}
