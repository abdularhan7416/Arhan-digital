import { Billing } from "./Billing";
import { due } from "./LeadDetails";
import { useState } from "react";
import {
  LayoutDashboard,
  Inbox,
  FileText,
  Globe,
  Layers,
  Package, CreditCard,
  Quote,
  Video,
  Settings,
  ArrowUpRight,
  LogOut,
  RefreshCw,
} from "lucide-react";
import { ContentEditor } from "./ContentEditor";
import { EnquiriesTable } from "./EnquiriesTable";
import { LEAD_STATUSES, type Enquiry } from "./types";
import "./workspace.css";

const tabs = [
  ["Overview", LayoutDashboard],
  ["Enquiries", Inbox],
  ["Blog posts", FileText, "blog_posts"],
  ["Portfolio", Globe, "portfolio_projects"],
  ["Services", Layers, "services"],
  ["Packages", Package, "packages"],
  ["Testimonials", Quote, "testimonials"],
  ["Videos", Video, "media_assets"],
  ["Homepage", Settings, "site_settings"],
  ["Invoices", CreditCard],
] as const;
export function Workspace({
  leads,
  error,
  busy,
  onRefresh,
  signOut,
  update,
}: {
  leads: Enquiry[];
  error: string;
  busy: boolean;
  onRefresh: () => void;
  signOut: () => void;
  update: (id: string, s: string) => void;
}) {
  const [page, go] = useState(0),
    [query, search] = useState(""),
    [stage, filter] = useState(""),
    [service, choose] = useState("");
  const tab = tabs[page];
  const visible = leads.filter(
    (l) =>
      (!stage || l.status === stage) &&
      (!service || l.service === service) &&
      [
        l.business_name,
        l.full_name,
        l.email,
        l.whatsapp,
        l.service,
        l.description,
        l.channel,
        l.lead_notes,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  const count = (s: string) => leads.filter((l) => l.status === s).length;
  function open(n: number, status = "") {
    if (
      document.querySelector('[data-edited="true"]') &&
      !window.confirm("Discard unsaved changes?")
    )
      return;
    filter(status);
    search("");
    choose("");
    go(n);
    window.scrollTo(0, 0);
  }
  return (
    <div className="studio">
      <aside>
        <a href="/" className="flex items-center gap-3 text-lg font-bold">
          <span className="rounded-xl bg-brand-500 p-2 text-sm">AD</span>Arhan
          Digital
        </a>
        <nav aria-label="Agency workspace">
          {tabs.map(([title, Icon], i) => (
            <button
              key={title}
              aria-pressed={i === page}
              onClick={() => open(i)}
            >
              <Icon size={17} />
              {title}
            </button>
          ))}
        </nav>
        <button
          className="flex items-center gap-2 text-sm"
          onClick={() => {
            if (
              !document.querySelector('[data-edited="true"]') ||
              confirm("Discard unsaved edits and sign out?")
            )
              signOut();
          }}
        >
          <LogOut size={16} />
          Sign out
        </button>
      </aside>
      <main>
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[.18em] text-indigo-300">
              Agency workspace
            </p>
            <h1 className="text-3xl font-bold">{tab[0]}</h1>
          </div>
          <a
            className="btn-secondary"
            target="_blank"
            href="/"
            rel="noreferrer"
          >
            View site <ArrowUpRight size={16} />
          </a>
        </header>
        {error && (
          <p role="alert" className="mb-5 text-amber-300">
            {error}
          </p>
        )}
        {page === 0 ? (
          <>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {["All enquiries", "New", "Demo Scheduled", "Converted"].map(
                (s, i) => (
                  <button
                    key={s}
                    className="panel text-left hover:border-indigo-400"
                    onClick={() => open(1, i ? s : "")}
                  >
                    <span className="text-sm text-slate-300">{s}</span>
                    <strong className="mt-3 block text-3xl">
                      {busy ? "…" : i ? count(s) : leads.length}
                    </strong>
                  </button>
                ),
              )}
            </div>
            {leads.some((l) => l.fields?.date || l.fields?.amount) && (
              <section className="panel mt-4">
                {leads.some((l) => l.fields?.amount) && (
                  <h2>
                    Confirmed receipts · ₹
                    {leads
                      .reduce(
                        (total, l) => total + Number(l.confirmed_inr || 0),
                        0,
                      )
                      .toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                  </h2>
                )}
                {leads.some((l) => l.fields?.date) && (
                  <p>{leads.filter(due).length} overdue follow-ups</p>
                )}
                {leads
                  .filter(due)
                  .sort((a, b) =>
                    String(a.follow_up_at).localeCompare(
                      String(b.follow_up_at),
                    ),
                  )
                  .map((l) => (
                    <button
                      className="block mt-2 text-amber-200"
                      key={l.id}
                      onClick={() => {
                        open(1);
                        search(l.business_name);
                      }}
                    >
                      {l.business_name} ·{" "}
                      {new Date(l.follow_up_at!).toLocaleString("en-IN")}
                    </button>
                  ))}
              </section>
            )}
            <div className="mt-5 grid gap-5 xl:grid-cols-[1.6fr_1fr]">
              <section className="panel">
                <div className="flex justify-between">
                  <h2>Latest enquiries</h2>
                  <button onClick={onRefresh} aria-label="Refresh enquiries">
                    <RefreshCw size={16} />
                  </button>
                </div>
                {!busy && !leads.length && (
                  <p className="py-6 text-slate-400">
                    New requests from your contact form will appear here.
                  </p>
                )}
                {leads.slice(0, 6).map((l) => (
                  <button
                    key={l.id}
                    onClick={() => {
                      open(1);
                      search(l.email);
                    }}
                    className="flex w-full items-center justify-between gap-4 border-b border-white/10 py-4 text-left"
                  >
                    <span className="min-w-0 break-words">
                      {l.business_name}
                      <small className="block text-slate-400">
                        {l.full_name} · {l.service}
                      </small>
                    </span>
                    <small className="text-indigo-200">{l.status}</small>
                  </button>
                ))}
                <button
                  className="mt-6 text-sm text-indigo-300"
                  onClick={() => open(1)}
                >
                  All enquiries →
                </button>
              </section>
              <section className="panel">
                <h2>Lead pipeline</h2>
                {LEAD_STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => open(1, s)}
                    className="mt-5 block w-full text-left text-sm"
                  >
                    <span className="flex justify-between">
                      {s}
                      <b>{count(s)}</b>
                    </span>
                    <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/10">
                      <span
                        className="block h-full rounded-full bg-indigo-400"
                        style={{
                          width:
                            (100 * count(s)) / Math.max(1, leads.length) + "%",
                        }}
                      />
                    </span>
                  </button>
                ))}
              </section>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {[2, 3, 4, 8].map((i) => (
                <button
                  key={i}
                  className="btn-secondary"
                  onClick={() => open(i)}
                >
                  Manage {tabs[i][0].toLowerCase()}
                </button>
              ))}
            </div>
          </>
        ) : page === 1 ? (
          <>
            <div className="mb-5 flex flex-wrap gap-3">
              <input
                className="min-w-0 flex-1"
                type="search"
                placeholder="Search name, mobile, company or message"
                aria-label="Search leads"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
              <select
                aria-label="Filter status"
                value={stage}
                onChange={(e) => filter(e.target.value)}
              >
                <option value="">All stages</option>
                {LEAD_STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <select
                aria-label="Filter service"
                value={service}
                onChange={(e) => choose(e.target.value)}
              >
                <option value="">All services</option>
                {[...new Set(leads.map((l) => l.service))].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <button onClick={onRefresh} aria-label="Refresh enquiries">
                <RefreshCw size={18} />
              </button>
            </div>
            <p className="mb-4 text-sm text-slate-300">
              {busy
                ? "Refreshing…"
                : visible.length +
                  " of " +
                  leads.length +
                  " enquiries · CSV includes these results"}
            </p>
            <EnquiriesTable
              onRefresh={onRefresh}
              enquiries={visible}
              onStatusChange={update}
            />
          </>
        ) : tab[0] === "Invoices" ? <Billing /> : tab.length === 3 ? (
          <ContentEditor key={tab[2]} table={tab[2]} />
        ) : null}
      </main>
    </div>
  );
}
