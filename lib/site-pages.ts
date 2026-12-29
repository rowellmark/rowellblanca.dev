import { STACKS } from '@/lib/stacks';
import { PLUGIN_CARDS } from '@/lib/plugins';

export interface SitePage {
  path: string;
  label: string;
  /** Relative weight in sitemap.xml: hubs and service pages above supporting ones. */
  priority: number;
  image?: string;
}

/**
 * Every fixed public page, grouped the way the site is organised. Feeds both sitemap.xml and the
 * /sitemap page, so add a new public page here once. Projects, posts and landing pages come from the database.
 */
export const SITE_PAGES: { title: string; pages: SitePage[] }[] = [
  {
    title: 'Main pages',
    pages: [
      { path: '', label: 'Home', priority: 1 },
      { path: '/about', label: 'About Rowell Mark Blanca', priority: 0.8 },
      { path: '/pricing', label: 'Pricing and project estimator', priority: 0.8 },
      { path: '/contact', label: 'Contact', priority: 0.8 },
    ],
  },
  {
    title: 'Services',
    pages: [
      { path: '/hire-uk-react-developer', label: 'React and Next.js development', priority: 0.9 },
      { path: '/hire-uk-wordpress-developer', label: 'WordPress development', priority: 0.9 },
    ],
  },
  {
    title: 'WordPress plugins',
    pages: [
      { path: '/plugins', label: 'All WordPress plugins', priority: 0.9 },
      ...PLUGIN_CARDS.map((p) => ({ path: p.href, label: p.name, priority: 0.8, image: p.image })),
    ],
  },
  {
    title: 'Work',
    pages: [
      { path: '/mywork', label: 'All projects', priority: 0.9 },
      { path: '/case-studies', label: 'Case studies', priority: 0.8 },
      { path: '/results', label: 'Results', priority: 0.6 },
      { path: '/work', label: 'Work by tech stack', priority: 0.7 },
      ...STACKS.filter((s) => !s.href).map((s) => ({ path: `/work/${s.slug}`, label: `Work: ${s.name}`, priority: 0.7 })),
    ],
  },
  {
    title: 'More',
    pages: [
      { path: '/blog', label: 'Blog', priority: 0.8 },
      { path: '/arcade', label: 'Arcade', priority: 0.3 },
      { path: '/privacy', label: 'Privacy policy', priority: 0.2 },
      { path: '/sitemap', label: 'Sitemap', priority: 0.2 },
    ],
  },
];
