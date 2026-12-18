import { SERVICES } from "@/data/services";
import { useCmsData } from "./useCmsData";
interface Override {
  id: string;
  slug: string;
  name: string;
  short_name: string;
  description: string;
  long_description: string;
  features: string[];
  benefits: string[];
  use_cases: string[];
  deliverables: string[];
  tools: string[];
}
export function useServices() {
  const { data } = useCmsData<Override>("services", []);
  return SERVICES.map((s) => {
    const r = data.find((row) => row.slug === s.slug);
    return !r
      ? s
      : {
          ...s,
          name: r.name,
          shortName: r.short_name || s.shortName,
          description: r.description,
          longDescription: r.long_description,
          features: r.features,
          benefits: r.benefits,
          useCases: r.use_cases,
          deliverables: r.deliverables,
          tools: r.tools,
        };
  });
}
