import industries from "@/data/industries.json";
import { waLink } from "./business";

export function demoLink(path: string) {
  const industry = industries.find(([slug]) => path.replace(/\/$/, "") === "/industries/" + slug);
  const context = industry ? " for " + industry[1] : "";
  return waLink("Hi Syed, I would like to discuss a digital growth, CRM and automation project" + context + " for our organisation. Please share the next steps for a tailored proposal.");
}
