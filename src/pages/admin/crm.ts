import type { Enquiry } from "./types";

// Match only known equivalents present on a row returned to the signed-in owner.
export function normaliseLead(row: Enquiry & Record<string, unknown>): Enquiry {
  const find = (...keys: string[]) =>
    keys.find((k) => Object.hasOwnProperty.call(row, k));
  const notes = find(
    "lead_notes",
    "internal_notes",
    "admin_notes",
    "crm_notes",
    "private_notes",
    "notes",
  );
  const date = find(
    "follow_up_at",
    "next_follow_up_at",
    "next_followup_at",
    "followup_at",
    "follow_up_date",
    "next_follow_up_date",
    "followup_date",
    "next_followup_date",
    "follow_up_on",
    "next_follow_up_on",
    "next_follow_up",
    "follow_up",
  );
  const verified = find(
    "payment_confirmed",
    "payment_received",
    "is_paid",
    "paid",
    "revenue_confirmed",
    "payment_verified",
  );
  const flag =
    verified && typeof row[verified] === "boolean" ? verified : undefined;
  const amount = find(
    "confirmed_inr",
    "confirmed_revenue_inr",
    "confirmed_amount_inr",
    "confirmed_revenue",
    "revenue_confirmed_inr",
    "amount_received_inr",
    "paid_amount_inr",
    "confirmed_amount",
    "amount_received",
    "paid_amount",
    "revenue_received",
    "payment_amount_inr",
    "amount_paid",
    "received_amount",
    "payment_received_inr",
    "revenue_inr",
    "payment_amount",
    "revenue",
  );
  const source = find(
    "channel",
    "lead_source",
    "traffic_source",
    "marketing_source",
  );
  const fields = {
    notes:
      notes && (row[notes] == null || typeof row[notes] === "string")
        ? notes
        : undefined,
    date:
      date &&
      (row[date] == null ||
        (typeof row[date] === "string" &&
          Number.isFinite(Date.parse(String(row[date])))))
        ? date
        : undefined,
    amount:
      amount &&
      (row[amount] == null ||
        typeof row[amount] === "number" ||
        /^\d+(\.\d+)?$/.test(String(row[amount])))
        ? amount
        : undefined,
    flag,
    source,
  };
  // Ambiguous amounts may be proposals. Never count them without confirmation.
  if (
    !flag &&
    fields.amount &&
    ["payment_amount_inr", "revenue_inr", "payment_amount", "revenue"].includes(
      fields.amount,
    )
  )
    fields.amount = undefined;
  const rawDate = fields.date && row[fields.date];
  const amountValue = fields.amount
    ? Number(row[fields.amount] ?? 0)
    : undefined;
  return {
    ...row,
    fields,
    lead_notes: fields.notes ? String(row[fields.notes] ?? "") : undefined,
    follow_up_at: rawDate ? String(rawDate) : null,
    confirmed_inr: flag && !row[flag] ? undefined : amountValue,
    channel: source && row[source] ? String(row[source]) : undefined,
  };
}

export function changes(lead: Enquiry, form: FormData) {
  const patch: Record<string, string | number | boolean | null> = {};
  const f = lead.fields;
  if (!f) return patch;
  if (f.notes && form.has("notes") && form.get("notes") !== lead.lead_notes)
    patch[f.notes] = String(form.get("notes"));
  if (
    f.date &&
    form.has("date") &&
    form.get("date") !== form.get("originalDate")
  ) {
    const date = String(form.get("date"));
    patch[f.date] = !date
      ? null
      : date.length === 10
        ? date
        : new Date(date).toISOString();
  }
  if (f.amount && form.has("amount")) {
    const raw = String(form.get("amount"));
    const n = Number(raw);
    if (raw && (n !== lead.confirmed_inr || form.has("confirmed"))) {
      if (!form.has("confirmed") || !Number.isFinite(n) || n < 0)
        throw Error(
          "Verify the amount received before saving a payment change.",
        );
      patch[f.amount] = n;
      if (f.flag) patch[f.flag] = n > 0;
    }
  }
  if (f.source && form.get("channel") && form.get("channel") !== lead.channel)
    patch[f.source] = String(form.get("channel"));
  return patch;
}
