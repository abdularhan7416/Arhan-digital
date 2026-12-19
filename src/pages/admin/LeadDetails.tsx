import { useState } from "react";
import type { Enquiry } from "./types";
import { supabase } from "@/lib/supabaseClient";

export function due(e: Enquiry) {
  return (
    !!e.follow_up_at &&
    Date.parse(e.follow_up_at) <= Date.now() &&
    !["Converted", "Lost", "Closed"].includes(e.status)
  );
}
export function LeadDetails({
  lead,
  onRefresh,
}: {
  lead: Enquiry;
  onRefresh: () => void;
}) {
  const [message, setMessage] = useState("");
  if (!("lead_notes" in lead))
    return <small className="block mt-2">{lead.source}</small>;
  const time = lead.follow_up_at ? new Date(lead.follow_up_at) : null;
  return (
    <details className="mt-3 min-w-44 text-sm">
      <summary
        className={
          due(lead)
            ? "text-amber-300 cursor-pointer"
            : "cursor-pointer text-indigo-200"
        }
      >
        {due(lead) ? "Overdue · " : ""}
        {time ? time.toLocaleString("en-IN") : "Notes & payment"}
      </summary>
      <form
        className="mt-3 grid gap-3"
        onSubmit={async (ev) => {
          ev.preventDefault();
          const f = new FormData(ev.currentTarget);
          const date = String(f.get("date") || "");
          const amount = Number(f.get("amount"));
          if (amount > 0 && !f.has("confirmed"))
            return setMessage("Confirm the received amount first.");
          setMessage("Saving…");
          const { error } = await supabase!
            .from("enquiries")
            .update({
              lead_notes: f.get("notes"),
              follow_up_at: date ? new Date(date).toISOString() : null,
              confirmed_inr: amount,
            })
            .eq("id", lead.id)
            .eq("updated_at", lead.updated_at)
            .select("id")
            .single();
          if (error)
            return setMessage(
              "Could not save. Refresh to check for newer changes.",
            );
          setMessage("Saved");
          onRefresh();
        }}
      >
        <span>Source · {lead.channel || "Unknown"}</span>
        <label>
          Private notes
          <textarea
            name="notes"
            maxLength={3000}
            defaultValue={lead.lead_notes || ""}
          />
        </label>
        <label>
          Follow up (local time)
          <input
            type="datetime-local"
            name="date"
            defaultValue={
              time
                ? new Date(time.getTime() - time.getTimezoneOffset() * 60000)
                    .toISOString()
                    .slice(0, 16)
                : ""
            }
          />
        </label>
        <label>
          Total received (₹)
          <input
            type="number"
            required
            min="0"
            step="0.01"
            name="amount"
            defaultValue={lead.confirmed_inr || 0}
          />
        </label>
        <label>
          <input type="checkbox" name="confirmed" /> Payment verified
        </label>
        <button disabled={message === "Saving…"} className="btn-primary">
          Save details
        </button>
        <span role="status">{message}</span>
      </form>
    </details>
  );
}
