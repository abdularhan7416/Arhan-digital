import industries from '@/data/industries.json';
import { waLink } from './business';

export function demoLink(path: string) {
  const industry = industries.find(([slug]) => path.replace(/\/$/, '') === '/industries/' + slug);
  return industry
    ? waLink('Hi Syed, can I see the free five-minute demo for ' + industry[1] + '?')
    : waLink();
}
