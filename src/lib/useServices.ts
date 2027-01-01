import { SERVICES } from "@/data/services";

// Keep the published service catalogue as the canonical source so legacy CMS rows
// cannot overwrite the current enterprise positioning or reintroduce retired offers.
export function useServices() {
  return SERVICES;
}
