import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { INITIAL_BLOG_POSTS } from '@/lib/initial-blog-data';
import { FALLBACK_PROJECTS } from '@/lib/fallback-projects';
import { SITE_PAGES } from '@/lib/site-pages';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.rowellblanca.dev';

  // 1. Fixed pages. No lastModified: stamping "now" on every request teaches crawlers to ignore the date.
  const staticRoutes: MetadataRoute.Sitemap = SITE_PAGES.flatMap((g) => g.pages).map((page) => ({
    url: `${baseUrl}${page.path}`,
    priority: page.priority,
    ...(page.image ? { images: [`${baseUrl}${page.image}`] } : {}),
  }));

  // 2. Automatically query all active projects created via Admin Dashboard
  let projectEntries: { permalink: string; updatedAt?: Date }[] = FALLBACK_PROJECTS.map((p) => ({ permalink: p.permalink }));

  try {
    const dbProjects = await prisma.project.findMany({
      where: { active: true },
      select: { permalink: true, createdAt: true },
      orderBy: { createdAt: 'desc' },
    });
    if (dbProjects.length > 0) {
      projectEntries = dbProjects.map((p) => ({
        permalink: p.permalink,
        updatedAt: p.createdAt || undefined,
      }));
    }
  } catch (error) {
    console.warn('Sitemap live database fetch fallback (using initial projects):', error);
  }

  const projectRoutes = projectEntries.map((item) => ({
    url: `${baseUrl}/mywork/${item.permalink}`,
    lastModified: item.updatedAt,
    priority: 0.7,
  }));

  // 3. Query all published blog posts (with initial blog posts fallback)
  let blogRoutes: MetadataRoute.Sitemap = INITIAL_BLOG_POSTS.filter((p) => p.published).map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.publishedAt ? new Date(post.publishedAt) : undefined,
    priority: 0.7,
  }));

  try {
    const dbPosts = await (prisma as any).blogPost.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true, publishedAt: true },
      orderBy: { publishedAt: 'desc' },
    });
    if (dbPosts.length > 0) {
      blogRoutes = dbPosts.map((post: any) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.updatedAt || post.publishedAt || undefined,
        priority: 0.7,
      }));
    }
  } catch (error) {
    console.warn('Sitemap live blog posts DB fetch fallback (using initial blog posts):', error);
  }

  // 4. Admin-created landing pages (the hire-uk-* fallbacks are already listed as standalone routes)
  let landingRoutes: MetadataRoute.Sitemap = [];
  try {
    const pages = await prisma.landingPage.findMany({ where: { active: true }, select: { slug: true, updatedAt: true } });
    landingRoutes = pages
      .filter((p) => !['hire-uk-react-developer', 'hire-uk-wordpress-developer'].includes(p.slug))
      .map((p) => ({
        url: `${baseUrl}/landing/${p.slug}`,
        lastModified: p.updatedAt,
        priority: 0.7,
      }));
  } catch (error) {
    console.warn('Sitemap landing pages DB fetch skipped:', error);
  }

  return [...staticRoutes, ...projectRoutes, ...blogRoutes, ...landingRoutes];
}


