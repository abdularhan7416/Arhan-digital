import { useState } from "react";
import { Link } from "react-router-dom";
import data from "@/data/india.json";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });
const labels = ["Campaign media spend (₹)", "Agency and other fees (₹)", "Qualified enquiries", "Sales opportunities"];

function Calculator() {
  const [values, setValues] = useState(["500000", "150000", "120", "24"]);
  const [ads, fees, leads, opportunities] = values.map(Number);
  const valid = values.every((v, i) => v.trim() && Number.isFinite(+v) && +v >= 0 && (i < 2 || Number.isSafeInteger(+v))) && opportunities <= leads;
  return (
    <section className="my-14 rounded-3xl border border-white/10 bg-[#101b31] p-6 text-white sm:p-10">
      <h2 className="text-2xl font-bold">Campaign efficiency calculator</h2>
      <p className="mt-4 leading-7">{data.example}</p>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        {labels.map((label, i) => (
          <label key={label} className="text-sm font-semibold text-white/75">{label}
            <input type="number" min="0" step={i < 2 ? "0.01" : "1"} value={values[i]}
              onChange={event => setValues(values.map((v, j) => i === j ? event.target.value : v))}
              className="mt-2 block w-full rounded-lg border border-white/15 bg-white/5 p-3 text-base text-white" />
          </label>
        ))}
      </div>
      <div aria-live="polite" className="font-semibold text-brand-200">
        {valid ? <div className="grid gap-4 sm:grid-cols-2">
          {[leads, opportunities].map((count, i) => <div key={i}>{i ? "Cost per sales opportunity" : "Cost per qualified enquiry"}
            <div className="mt-1 break-words text-2xl">{count ? money.format((ads + fees) / count) : "No " + (i ? "opportunities" : "enquiries")}</div>
          </div>)}
        </div> : "Use non-negative costs and whole counts. Sales opportunities cannot exceed qualified enquiries."}
      </div>
      <p className="mt-5 text-sm leading-6">Illustrative inputs only. Replace them with your actual campaign spend, fees, qualified enquiries and sales opportunities. Use the results to compare channels and review lead quality with your sales team.</p>
    </section>
  );
}

export default function IndiaPage() {
  useSeo({ title: data.title, description: data.description, path: data.path, jsonLd: breadcrumbJsonLd([{name:"Home",path:"/"},{name:"India",path:data.path}]) });
  return (
    <article className="mx-auto max-w-5xl px-6 pb-24 pt-32">
      <Link className="eyebrow underline" to="/">Arhan Digital · Hyderabad</Link>
      <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">{data.heading}</h1>
      <p className="my-6 max-w-2xl text-lg leading-8 text-white/80">{data.intro}</p>
      <Link to="/contact" className="btn-primary">Discuss your project →</Link>
      <h2 className="mb-5 mt-14 text-3xl font-bold">Where can digital systems create more value?</h2>
      {data.choices.map(([goal, name, body, path]) => (
        <section key={path} className="grid gap-4 border-t border-white/20 py-6 sm:grid-cols-[1fr_1.5fr]">
          <h3 className="text-xl font-semibold">{goal}</h3>
          <div><p className="mb-3 leading-7 text-white/80">{body}</p><Link to={path} className="text-brand-300 underline">{name} →</Link></div>
        </section>
      ))}
      <Calculator />
      <h2 className="text-2xl font-bold">Working with us from another city</h2>
      <p className="my-5 max-w-3xl leading-7 text-white/80">{data.handoff}</p>
      <div className="flex flex-wrap items-center gap-6">
        <Link to="/contact" className="btn-primary">Request a quote</Link>
        <Link to="/blog/choosing-digital-marketing-agency-india" className="text-brand-300 underline">Compare agency proposals →</Link>
      </div>
    </article>
  );
}
