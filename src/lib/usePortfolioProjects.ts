import { PROJECTS } from '@/data/projects';
import { useCmsData } from '@/lib/useCmsData';

interface CmsProject {
  id: string;
  slug: string;
  image: string | null;
}

const FEATURED_SLUGS = ['hotel-temple-tree', 'the-balcony-suites'];

export function usePortfolioProjects() {
  const { data: cmsProjects } = useCmsData<CmsProject>('portfolio_projects', [], {
    orderBy: 'display_order',
    ascending: true,
  });

  // The curated local descriptions remain the source of truth. CMS is used only
  // for optional preview imagery so old admin copy cannot reintroduce retired positioning.
  return PROJECTS
    .filter((project) => FEATURED_SLUGS.includes(project.slug))
    .map((project) => ({
      ...project,
      image: cmsProjects.find((item) => item.slug === project.slug)?.image ?? null,
    }));
}
