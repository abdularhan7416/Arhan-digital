import { useState } from "react";
import type { Enquiry } from "./types";
import { supabase } from "@/lib/supabaseClient";

export function due(e: Enquiry) {
  return (
    !!e.follow_up_at &&
    (e.follow_up_at.length === 10
      ? Date.parse(e.follow_up_at + "T23:59:59")
      : Date.parse(e.follow_up_at)) <= Date.now() &&
    !["Converted", "Lost", "Closed"].includes(e.status)
  );
}
import { changes } from "./crm";
export function LeadDetails({
  lead,
  onRefresh,
}: {
  lead: Enquiry;
  onRefresh: () => void;
}) {
  const [message, setMessage] = useState("");
  const f = lead.fields ?? {};
  const dateOnly =
    f.date === "follow_up_at" || f.date?.endsWith("_date") || lead.follow_up_at?.length === 10;
  const time = lead.follow_up_at ? new Date(lead.follow_up_at) : null;
  const original = time
    ? dateOnly
      ? lead.follow_up_at!.slice(0, 10)
      : new Date(time.getTime() - time.getTimezoneOffset() * 60000)
          .toISOString()
          .slice(0, 16)
    : "";
  const source =
    lead.channel ||
    (lead.source === "website_contact_form" ? "Website form" : lead.source);
  const editable = f.notes || f.date || f.amount || f.source;
  return (
    <div className="mt-2 min-w-44 text-sm">
      <small className="block text-slate-300">{source === "Unknown" ? "Website form · source unknown" : source}</small>
      <details className="mt-2">
        <summary
          className={
            due(lead)
              ? "cursor-pointer text-amber-300"
              : "cursor-pointer text-indigo-200"
          }
        >
          {due(lead) ? "Overdue · " : ""}
          {time
            ? dateOnly
              ? original
              : time.toLocaleString("en-IN")
            : "Lead details"}
        </summary>
        <form
          key={lead.updated_at}
          className="mt-3 grid gap-3"
          onSubmit={async (ev) => {
            ev.preventDefault();
            if (message === "Saving…") return;
            try {
              const patch = changes(lead, new FormData(ev.currentTarget));
              if (!Object.keys(patch).length)
                return setMessage("No changes to save.");
              setMessage("Saving…");
              const { error } = await supabase!
                .from("enquiries")
                .update(patch)
                .eq("id", lead.id)
                .eq("updated_at", lead.updated_at)
                .select("id")
                .single();
              if (error)
                return setMessage(
                  "Save failed. Refresh and check the latest details.",
                );
              setMessage("Saved");
              onRefresh();
            } catch (err) {
              setMessage(
                err instanceof Error && err.message.startsWith("Verify")
                  ? err.message
                  : "Could not confirm the save. Refresh before retrying.",
              );
            }
          }}
        >
          {f.source && (
            <label>
              Lead source
              <select name="channel" defaultValue={lead.channel || ""}>
                {[
                  ...new Set([
                    lead.channel || "",
                    "Google Ads",
                    "Google organic",
                    "WhatsApp",
                    "Instagram",
                    "Direct",
                    "Referral",
                    "Unknown",
                  ]),
                ].map((x) => (
                  <option key={x} value={x} disabled={!x}>
                    {x || "Choose source"}
                  </option>
                ))}
              </select>
            </label>
          )}
          {f.notes && (
            <label>
              Private notes
              <textarea
                name="notes"
                maxLength={3000}
                defaultValue={lead.lead_notes}
              />
            </label>
          )}
          {f.date && (
            <label>
              Follow up {dateOnly ? "" : "(local time)"}
              <input type="hidden" name="originalDate" value={original} />
              <input
                type={dateOnly ? "date" : "datetime-local"}
                name="date"
                defaultValue={original}
              />
            </label>
          )}
          {f.amount && (
            <>
              <label>
                Total received (₹)
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  name="amount"
                  defaultValue={lead.confirmed_inr ?? ""}
                />
              </label>
              <label>
                <input type="checkbox" name="confirmed" /> I verified this
                payment change
              </label>
            </>
          )}
          {editable && (
            <button disabled={message === "Saving…"} className="btn-primary">
              Save details
            </button>
          )}
          <span role="status">{message}</span>
          {(!f.notes || !f.date || !f.amount || !f.source) && (
            <small className="text-slate-300">
              Unavailable in this database ·{" "}
              {[
                !f.notes && "notes",
                !f.date && "follow-up",
                !f.amount && "confirmed payment",
                !f.source && "marketing channel",
              ]
                .filter(Boolean)
                .join(", ")}
            </small>
          )}
        </form>
      </details>
    </div>
  );
}
