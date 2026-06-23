/* ============================================================
   EVLocator — Dynamic Sitemap
   Generates comprehensive sitemap for all pages
   ============================================================ */

import type { MetadataRoute } from 'next';
import {
  getAllStationSlugs,
  getAllCitySlugs,
  getAllOperatorSlugs,
  getAllBlogSlugs,
} from '@/lib/data';

const BASE_URL = 'https://evlocator.in';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  /* Fetch all slugs in parallel */
  const [stationSlugs, citySlugs, operatorSlugs, blogSlugs] =
    await Promise.all([
      getAllStationSlugs(),
      getAllCitySlugs(),
      getAllOperatorSlugs(),
      getAllBlogSlugs(),
    ]);

  const now = new Date();

  /* --- Static pages --- */
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/search`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/submit-station`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ];

  /* --- City pages --- */
  const cityPages: MetadataRoute.Sitemap = citySlugs.map((slug) => ({
    url: `${BASE_URL}/ev-charging-stations-in-${slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  /* --- Station pages --- */
  const stationPages: MetadataRoute.Sitemap = stationSlugs.map((slug) => ({
    url: `${BASE_URL}/charging-station/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  /* --- Operator pages --- */
  const operatorPages: MetadataRoute.Sitemap = operatorSlugs.map((slug) => ({
    url: `${BASE_URL}/operator/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  /* --- Blog posts --- */
  const blogPages: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...cityPages,
    ...stationPages,
    ...operatorPages,
    ...blogPages,
  ];
}
