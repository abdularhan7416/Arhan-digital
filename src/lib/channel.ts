export function detectChannel(url: string, referrer: string) {
  const p = new URL(url).searchParams;
  const source = p.get("utm_source")?.toLowerCase();
  const medium = p.get("utm_medium")?.toLowerCase();
  if (
    p.has("gclid") ||
    p.has("gbraid") ||
    p.has("wbraid") ||
    (source === "google" && ["cpc", "ppc", "paid"].includes(medium || ""))
  )
    return "Google Ads";
  const host = referrer ? new URL(referrer).hostname : "";
  if (
    source === "instagram" ||
    source === "ig" ||
    /(^|\.)instagram\.com$/.test(host)
  )
    return "Instagram";
  if (source === "whatsapp" || /(^|\.)whatsapp\.com$/.test(host))
    return "WhatsApp";
  if (
    (source === "google" && medium === "organic") ||
    /^(www\.)?google\.(com|co\.in)$/.test(host)
  )
    return "Google organic";
  return source || host ? "Referral" : "Direct";
}
export const channel =
  typeof document === "undefined"
    ? "Unknown"
    : detectChannel(location.href, document.referrer);
