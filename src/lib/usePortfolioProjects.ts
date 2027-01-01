import { PROJECTS } from '@/data/projects';
import { useCmsData } from '@/lib/useCmsData';
interface CmsProject {
  id: string;
  slug: string;
  name: string;
  category: string;
  industry: string;
  description: string;
  features: string[];
  url: string;
  image: string | null;
  display_order: number;
}

export function usePortfolioProjects() {
  const { data: cmsProjects } = useCmsData<CmsProject>('portfolio_projects', [], {
    orderBy: 'display_order',
    ascending: true,
  });
  if (cmsProjects.length > 0) {
    return cmsProjects.filter((p) => ['hotel-temple-tree', 'the-balcony-suites', 'advocate-sofia-sameer'].includes(p.slug)).map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      industry: p.industry,
      description: p.description,
      features: p.features ?? [],
      url: p.url,
      image: p.image,
      accent: PROJECTS.find(item => item.slug === p.slug)?.accent ?? 'from-brand-500 to-violet-500',
      kind: p.slug === 'reviewqr' ? 'Own product' : 'Client-style demo project',
    }));
  }
  return PROJECTS.filter((p) => ['hotel-temple-tree', 'the-balcony-suites', 'advocate-sofia-sameer'].includes(p.slug)).map((p) => ({ ...p, image: null, accent: p.accent }));
}

