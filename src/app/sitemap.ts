import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';
import { categories } from '@/lib/categories';

export const dynamic = 'force-static';
export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.compors.com';
  const posts = getAllPosts();

  const latest = new Date(
    Math.max(...posts.map((p) => new Date(p.updated || p.date).getTime()))
  );
  const policyDate = new Date('2026-12-24');

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl + '/', lastModified: latest, changeFrequency: 'daily', priority: 1.0 },
    { url: baseUrl + '/blog/', lastModified: latest, changeFrequency: 'daily', priority: 0.9 },
    { url: baseUrl + '/about/', lastModified: policyDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: baseUrl + '/editorial-policy/', lastModified: policyDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: baseUrl + '/contact/', lastModified: policyDate, changeFrequency: 'monthly', priority: 0.6 },
    { url: baseUrl + '/privacy-policy/', lastModified: policyDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: baseUrl + '/terms/', lastModified: policyDate, changeFrequency: 'yearly', priority: 0.3 },
  ];

  // lastmod = the article's real last-updated date, not the build time.
  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: baseUrl + '/' + post.slug + '/',
    lastModified: new Date(post.updated || post.date),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: baseUrl + '/category/' + cat.slug + '/',
    lastModified: latest,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...postRoutes, ...categoryRoutes];
}
