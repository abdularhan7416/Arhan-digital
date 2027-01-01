import { Link } from "react-router-dom";
import { ArrowRight, Search, Workflow, Globe2, BarChart3 } from "lucide-react";
import data from "@/data/hyderabad.json";
import { useSeo, breadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/business";

export default function HyderabadPage() {
  useSeo({
    title: data.title,
    description: data.description,
    path: "/digital-marketing-agency-hyderabad",
    jsonLd: [
      breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Digital Marketing Agency in Hyderabad", path: "/digital-marketing-agency-hyderabad" }]),
      {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: "Arhan Digital",
        url: SITE_URL,
        description: data.description,
        telephone: "+916305276876",
        areaServed: [{ "@type": "City", name: "Hyderabad" }, { "@type": "Country", name: "India" }],
        address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
        serviceType: ["Search engine optimisation", "Website development", "Performance marketing", "CRM development", "AI workflow automation"]
      }
    ]
  });

  return <article className="pt-28 pb-24 sm:pt-36">
    <section className="container-shell">
      <p className="eyebrow">Hyderabad · Telangana · India</p>
      <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">{data.heading}</h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">{data.intro}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/contact" className="btn-primary">Discuss your project <ArrowRight size={16}/></Link>
        <Link to="/portfolio" className="btn-secondary">View capability demonstrations</Link>
      </div>
      <p className="mt-5 text-xs leading-6 text-white/45">Based in Hyderabad. Working with organisations across India. Every engagement is scoped after discovery; rankings, lead volumes and commercial outcomes are not guaranteed.</p>
    </section>

    <section className="container-shell mt-20">
      <div className="max-w-3xl"><p className="eyebrow">Digital growth capabilities</p><h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">One connected plan for visibility, conversion and operations.</h2><p className="mt-4 text-sm leading-7 text-white/60">Choose the capability that matches your current business challenge. Where several systems are involved, we map the complete customer journey before recommending an implementation.</p></div>
      <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {data.services.map(([name,body,path],i)=><div key={path} className="rounded-2xl border border-white/10 bg-navy/50 p-6"><p className="text-xs font-bold text-brand-300">0{i+1}</p><h3 className="mt-3 text-lg font-semibold text-white">{name}</h3><p className="mt-3 min-h-20 text-sm leading-7 text-white/60">{body}</p><Link to={path} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-200">Explore service <ArrowRight size={15}/></Link></div>)}
      </div>
    </section>

    <section className="container-shell mt-20 grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
      <div><p className="eyebrow">Industries</p><h2 className="mt-3 text-3xl font-semibold text-white">Supporting different operating environments.</h2><p className="mt-4 text-sm leading-7 text-white/60">The right approach depends on your customer journey, sales model, teams and systems—not a one-size-fits-all package.</p></div>
      <ul className="grid gap-3 sm:grid-cols-2">{data.sectors.map((sector)=><li key={sector} className="rounded-xl border border-white/10 bg-white/[0.035] p-4 text-sm text-white/75">{sector}</li>)}</ul>
    </section>

    <section className="container-shell mt-20">
      <p className="eyebrow">How we work</p><h2 className="mt-3 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">A clear process from business challenge to measurable improvement.</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">{data.process.map(([name,body],i)=><div key={name} className="rounded-2xl border border-white/10 bg-navy/50 p-6"><p className="text-xs font-bold text-brand-300">PHASE 0{i+1}</p><h3 className="mt-3 text-lg font-semibold text-white">{name}</h3><p className="mt-2 text-sm leading-7 text-white/60">{body}</p></div>)}</div>
    </section>

    <section className="container-shell mt-20 grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
      <div><p className="eyebrow">Frequently asked questions</p><h2 className="mt-3 text-3xl font-semibold text-white">Before you choose a digital partner.</h2></div>
      <div className="space-y-5">{data.faqs.map(([question,answer])=><div key={question} className="border-b border-white/10 pb-5"><h3 className="font-semibold text-white">{question}</h3><p className="mt-2 text-sm leading-7 text-white/60">{answer}</p></div>)}</div>
    </section>

    <section className="container-shell mt-20"><div className="rounded-3xl border border-brand-300/20 bg-brand-400/[0.07] p-7 sm:p-10"><p className="text-xs font-semibold uppercase tracking-[.18em] text-brand-200">Start with your business goal</p><h2 className="mt-3 max-w-2xl text-3xl font-semibold text-white">Need an SEO, website, CRM or automation partner in Hyderabad?</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">Tell us what you want to improve, which systems you already use and who needs to be involved. We will review the brief and outline a practical next step.</p><Link to="/contact" className="btn-primary mt-6">Request a project discussion <ArrowRight size={16}/></Link></div></section>
  </article>;
}
