export const inr = (paise: number) => (paise / 100).toLocaleString("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2 });

// Fixed-scope implementation engagements. Values are in INR; presentation multiplies by 100 for the paise formatter.
export const packages: Record<string, number> = {
  "Growth Foundation": 50000,
  "Growth Engine": 150000,
  "Enterprise Transformation": 300000,
};

// Individual modules are scoped inside a project proposal rather than advertised as low-cost add-ons.
export const rates: [string, string, number, string, string][] = [];

export const terms =
  "Project engagements start at ₹50,000 and are scoped around agreed business outcomes, deliverables and milestones. A 50% advance reserves the project; the remaining milestones are invoiced against the signed proposal. Ongoing SEO, content operations, campaign management, advertising spend, hosting, API usage and third-party subscriptions are quoted separately. Your accounts and data ownership are agreed at kickoff.";

export const price = (amount: number, unit: string) =>
  inr(amount * 100) +
  (unit === "month" ? " / month" : unit === "video" ? " / video" : unit === "setup" ? " one-time setup" : " one-time");