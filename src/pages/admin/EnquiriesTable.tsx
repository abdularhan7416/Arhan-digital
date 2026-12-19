import { LeadDetails } from "./LeadDetails";
import { useState } from "react";
import { Download } from "lucide-react";
import type { Enquiry } from "@/pages/admin/types";
import { LEAD_STATUSES } from "@/pages/admin/types";

const STATUS_STYLES: Record<string, string> = {
  New: "bg-brand-500/20 text-brand-200 border-brand-400/40",
  Contacted: "bg-amber-500/15 text-amber-300 border-amber-400/40",
  "Demo Scheduled": "bg-violet-500/15 text-violet-300 border-violet-400/40",
  "Proposal Sent": "bg-sky-500/15 text-sky-300 border-sky-400/40",
  Converted: "bg-emerald-500/15 text-emerald-300 border-emerald-400/40",
  Closed: "bg-white/10 text-white/50 border-white/20",
};

export function EnquiriesTable({
  enquiries,
  onRefresh,
  onStatusChange,
}: {
  onRefresh: () => void;
  enquiries: Enquiry[];
  onStatusChange: (id: string, status: string) => void;
}) {
  const [exporting, setExporting] = useState(false);

  const exportCsv = () => {
    setExporting(true);
    try {
      const header = [
        "Date",
        "Full Name",
        "Business",
        "WhatsApp",
        "Email",
        "Industry",
        "Service",
        "Budget",
        "Status",
        "Source",
        "Follow up",
        "Received INR",
        "Description",
      ];
      const rows = enquiries.map((e) => [
        new Date(e.created_at).toLocaleString("en-IN"),
        e.full_name,
        e.business_name,
        e.whatsapp,
        e.email,
        e.industry,
        e.service,
        e.budget,
        e.status,
        e.channel || e.source,
        e.follow_up_at || "",
        String(e.confirmed_inr ?? ""),
        e.description.replace(/\n/g, " "),
      ]);
      const csv = [header, ...rows]
        .map((row) =>
          row
            .map(
              (cell) =>
                `"${String(cell ?? "")
                  .replace(/^([\s]*[=+@-])/, "'$1")
                  .replace(/"/g, '""')}"`,
            )
            .join(","),
        )
        .join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `arhan-digital-leads-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-navy/50">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <h2 className="font-display text-base font-bold text-white">
          Leads & Enquiries
        </h2>
        <button
          type="button"
          onClick={exportCsv}
          disabled={exporting || enquiries.length === 0}
          className="btn-secondary !px-4 !py-2 text-xs"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </button>
      </div>

      {enquiries.length === 0 ? (
        <p className="px-5 py-12 text-center text-sm text-white/50">
          No matching enquiries. Try clearing your filters.
        </p>
      ) : (
        <>
          <div className="grid gap-3 p-3 lg:hidden">
            {enquiries.map((e) => (
              <article key={e.id} className="panel break-words">
                <small className="text-indigo-300">
                  {new Date(e.created_at).toLocaleDateString("en-IN")} ·{" "}
                  {e.service}
                </small>
                <h3 className="mt-2 text-lg font-semibold">
                  {e.business_name}
                </h3>
                <p>
                  {e.full_name} · {e.industry}
                </p>
                <p className="mt-4 whitespace-pre-wrap text-slate-300">
                  {e.description}
                </p>
                <p className="mt-2 text-sm">{e.budget}</p>
                <div className="my-4 flex flex-wrap gap-4 text-sm">
                  <a
                    className="text-green-300"
                    href={"https://wa.me/" + e.whatsapp.replace(/\D/g, "")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp ↗
                  </a>
                  <a className="text-indigo-200" href={"mailto:" + e.email}>
                    Email ↗
                  </a>
                </div>
                <select
                  value={e.status}
                  aria-label={"Status for " + e.full_name}
                  onChange={(event) => onStatusChange(e.id, event.target.value)}
                >
                  {LEAD_STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <LeadDetails lead={e} onRefresh={onRefresh} />
              </article>
            ))}
          </div>
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-white/45">
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 font-semibold">Name / Business</th>
                  <th className="px-5 py-3 font-semibold">Contact</th>
                  <th className="px-5 py-3 font-semibold">Service</th>
                  <th className="px-5 py-3 font-semibold">Description</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((enquiry) => (
                  <tr
                    key={enquiry.id}
                    className="border-b border-white/5 align-top last:border-0 hover:bg-white/[0.02]"
                  >
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-white/55">
                      {new Date(enquiry.created_at).toLocaleDateString(
                        "en-IN",
                        { day: "numeric", month: "short" },
                      )}
                      <span className="block text-white/35">
                        {new Date(enquiry.created_at).toLocaleTimeString(
                          "en-IN",
                          { hour: "2-digit", minute: "2-digit" },
                        )}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-medium text-white">
                        {enquiry.full_name}
                      </span>
                      <span className="block text-xs text-white/50">
                        {enquiry.business_name}
                      </span>
                      <span className="block text-xs text-white/40">
                        {enquiry.industry}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs">
                      <a
                        href={`https://wa.me/${enquiry.whatsapp.replace(/[^\d]/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-[#25D366] hover:underline"
                      >
                        {enquiry.whatsapp}
                      </a>
                      <a
                        href={`mailto:${enquiry.email}`}
                        className="mt-1 block break-all text-white/55 hover:text-white"
                      >
                        {enquiry.email}
                      </a>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-xs text-white/75">
                        {enquiry.service}
                      </span>
                      {enquiry.budget && enquiry.budget !== "Not sure yet" && (
                        <span className="mt-1 block text-xs text-white/40">
                          Budget: {enquiry.budget}
                        </span>
                      )}
                    </td>
                    <td className="max-w-[220px] px-5 py-4 text-xs leading-relaxed text-white/60">
                      {enquiry.description}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={enquiry.status}
                        onChange={(e) =>
                          onStatusChange(enquiry.id, e.target.value)
                        }
                        aria-label={`Status for ${enquiry.full_name}`}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${STATUS_STYLES[enquiry.status] ?? STATUS_STYLES.New}`}
                      >
                        {LEAD_STATUSES.map((status) => (
                          <option
                            key={status}
                            value={status}
                            className="bg-navy text-white"
                          >
                            {status}
                          </option>
                        ))}
                      </select>
                      <LeadDetails lead={enquiry} onRefresh={onRefresh} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
