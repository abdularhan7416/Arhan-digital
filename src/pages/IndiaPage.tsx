import { useState } from "react";
import { Link } from "react-router-dom";
import data from "@/data/india.json";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });
const labels = ["Ad spend (₹)", "Fees and other costs (₹)", "Genuine enquiries", "Confirmed bookings"];

function Calculator() {
  const [values, setValues] = useState(["12000", "3000", "60", "10"]);
  const [ads, fees, leads, bookings] = values.map(Number);
  const valid = values.every((v, i) => v.trim() && Number.isFinite(+v) && +v >= 0 && (i < 2 || Number.isSafeInteger(+v))) && bookings <= leads;
  return (
    <section className="my-14 rounded-3xl bg-[#FAF7F0] p-6 text-slate-900 sm:p-10">
      <h2 className="text-2xl font-bold">Cost per enquiry and booking calculator</h2>
      <p className="mt-4 leading-7">{data.example}</p>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        {labels.map((label, i) => (
          <label key={label} className="text-sm font-semibold">{label}
            <input type="number" min="0" step={i < 2 ? "0.01" : "1"} value={values[i]}
              onChange={event => setValues(values.map((v, j) => i === j ? event.target.value : v))}
              className="mt-2 block w-full rounded-lg border border-slate-400 bg-white p-3 text-base text-slate-900" />
          </label>
        ))}
      </div>
      <div aria-live="polite" className="font-semibold text-blue-900">
        {valid ? <div className="grid gap-4 sm:grid-cols-2">
          {[leads, bookings].map((count, i) => <div key={i}>{i ? "Cost per booking" : "Cost per enquiry"}
            <div className="mt-1 break-words text-2xl">{count ? money.format((ads + fees) / count) : "No " + (i ? "bookings" : "enquiries")}</div>
          </div>)}
        </div> : "Use non-negative costs and whole counts. Count one booking per converted enquiry at most."}
      </div>
      <p className="mt-5 text-sm leading-6">Divide total spend by the number of enquiries or confirmed bookings. Compare the booking cost with what you earn per stay after direct costs. Exclude duplicate messages and cancelled stays.</p>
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
      <h2 className="mb-5 mt-14 text-3xl font-bold">Where are you losing customers?</h2>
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
