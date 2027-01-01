export const inr = (paise: number) => (paise / 100).toLocaleString("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2 });

// Arhan Digital now scopes engagements around organisation size, requirements and delivery complexity.
// Do not publish low-level module rates or generic package prices; commercial proposals are tailored.
export const packages: Record<string, number> = {};
export const rates: [string, string, number, string, string][] = [];

export const terms =
  "Every engagement begins with a discovery discussion and a written proposal covering objectives, scope, deliverables, dependencies, milestones, responsibilities and investment. Ongoing optimisation, media spend, hosting, API usage and third-party subscriptions are identified separately. Account access, data ownership and handover are agreed before implementation.";

export const price = (amount: number, unit: string) =>
  inr(amount * 100) +
  (unit === "month" ? " / month" : unit === "video" ? " / video" : unit === "setup" ? " one-time setup" : " one-time");
