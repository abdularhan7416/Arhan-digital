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
  const [slug, name, title, question, flow, staff, metric, service, serviceLabel = "Explore this capability"] = item;
  const path = "/industries/" + slug;
  useSeo({
    title: "Digital Growth & Automation for " + name + " | Arhan Digital",
    description: title + ". " + flow,
    path,
    jsonLd: breadcrumbJsonLd([{ name: "Home", path: "/" }, { name, path }]),
  });

  return (
    <article className="mx-auto max-w-4xl px-6 pb-28 pt-28 text-white">
      <p className="eyebrow">{name} · Industry solutions</p>
      <h1 className="mt-5 font-display text-4xl font-bold sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-3xl leading-7 text-white/70">
        We map the digital touchpoints and internal workflows around this sector—from customer discovery and enquiry through team ownership, follow-up, reporting and operational visibility. The final design depends on your existing platforms and governance requirements.
      </p>
      <div className="mt-7">
        <a
          className="inline-flex min-h-12 items-center rounded-lg bg-emerald-200 px-5 text-sm font-semibold text-emerald-950 hover:bg-emerald-100"
          href={waLink("Hello Arhan Digital, our organisation would like to discuss a tailored project for " + name + ". Please share the next steps.")}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location: slug })}
        >
          Discuss a project for this industry
        </a>
        <p className="mt-3 text-sm text-white/60">Opens a project enquiry message that you can review before sending.</p>
      </div>
      <p className="mt-10 border-t border-white/20 pt-7 font-serif text-2xl italic text-[#F2C993]">“{question}”</p>
      <div className="my-8 grid gap-6 sm:grid-cols-2">
        {[
          ["Customer journey", flow],
          ["Team workflow", staff],
        ].map(([heading, body]) => (
          <section key={heading}>
            <h2 className="text-xl font-bold">{heading}</h2>
            <p className="mt-3 leading-7 text-white/75">{body}</p>
          </section>
        ))}
      </div>
      <p className="mb-8 border-l-2 border-emerald-400 pl-4">Illustrative measure to define during discovery · {metric}</p>
      <div className="flex flex-wrap items-center gap-5">
        <Link className="underline" to={"/services/" + service}>{serviceLabel}</Link>
        <Link className="underline" to="/contact">Request a tailored proposal</Link>
      </div>
    </article>
  );
}
