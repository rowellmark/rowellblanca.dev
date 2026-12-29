import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/ui/page-hero';
import { getPublishedPosts } from '@/lib/blog';
import { getActiveProjects } from '@/lib/projects';
import { pageMetadata } from '@/lib/seo';
import { SITE_PAGES } from '@/lib/site-pages';

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  path: '/sitemap',
  title: 'Sitemap',
  description: 'Every page on rowellblanca.dev in one list: services, WordPress plugins, projects, case studies and blog articles.',
});

export default async function SitemapPage() {
  const [projects, posts] = await Promise.all([getActiveProjects(), getPublishedPosts()]);
  const groups = [
    ...SITE_PAGES.map((g) => ({ title: g.title, links: g.pages.map((p) => ({ href: p.path || '/', label: p.label })) })),
    { title: 'Projects', links: projects.map((p) => ({ href: `/mywork/${p.permalink}`, label: p.sitename })) },
    { title: 'Blog articles', links: posts.map((p) => ({ href: `/blog/${p.slug}`, label: p.title })) },
  ].filter((g) => g.links.length > 0);

  return (
    <div className="bg-brand-bg">
      <PageHero label="Sitemap" titleLines={['Every page,', 'in one place.']} accentLine={1} lead="Services, WordPress plugins, projects and articles, grouped by topic." />
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-20 lg:py-28 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <section key={g.title} aria-label={g.title}>
            <h2 className="m-0 mb-4 text-2xl font-extrabold tracking-[-0.03em] text-brand-navy">{g.title}</h2>
            <ul className="m-0 p-0 list-none border-t border-brand-border">
              {g.links.map((l) => (
                <li key={l.href} className="border-b border-brand-border">
                  <Link href={l.href} className="flex items-center min-h-[48px] py-2 font-medium text-brand-navy hover:text-amber-700 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
