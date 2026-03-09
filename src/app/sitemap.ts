import { MetadataRoute } from 'next';
import getMarkDownData from '@/utils/getMarkDownData';
import fs from 'node:fs';
import path from 'node:path';
import { ROBOTS_DISALLOW, SITE_URL } from './robots';

/**
 * Categorized Sitemap Generator for TanıtımX
 * Organizes URLs by category: Core, Services, Blog, Case-Study, Customer.
 */

const BASE_URL = SITE_URL;

const isDynamicSegment = (segment: string) => segment.startsWith('[') && segment.endsWith(']');
const isRouteGroup = (segment: string) => segment.startsWith('(') && segment.endsWith(')');

const normalizePathname = (pathname: string) => {
  if (!pathname.startsWith('/')) pathname = `/${pathname}`;
  pathname = pathname.replace(/\/{2,}/g, '/');
  if (pathname !== '/' && pathname.endsWith('/')) pathname = pathname.slice(0, -1);
  return pathname;
};

const toUrl = (pathname: string) => `${BASE_URL}${normalizePathname(pathname)}`;

const isExcludedByRobots = (pathname: string) => {
  const normalized = normalizePathname(pathname);
  return ROBOTS_DISALLOW.some((rawRule) => {
    const rule = normalizePathname(rawRule);
    if (rule === '/') return true;
    if (normalized === rule) return true;
    return normalized.startsWith(`${rule}/`);
  });
};

const RECENTLY_REMOVED_PAGES = [
  'whitepaper', 'why-choose-us', 'stripe', 'use-case', 'tutorial',
  'testimonial', 'terms-conditions', 'team', 'success-stories',
  'services', 'security', 'refund-policy', 'faq', 'features',
  'download', 'changelog', 'career', 'affiliates', 'affiliate-policy'
];

const getStaticAppPathnames = (): string[] => {
  const appDir = path.resolve('src/app');
  const pageFileRegex = /^page\.(t|j)sx?$/;
  const pathnames = new Set<string>();

  const walk = (dirPath: string, segments: string[]) => {
    if (!fs.existsSync(dirPath)) return;
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;

      const fullPath = path.join(dirPath, entry.name);
      if (entry.isDirectory()) {
        if (entry.name.startsWith('@') || isDynamicSegment(entry.name)) continue;

        // Exclude pages marked for removal
        if (RECENTLY_REMOVED_PAGES.includes(entry.name)) continue;

        if (isRouteGroup(entry.name)) {
          walk(fullPath, segments);
        } else {
          walk(fullPath, [...segments, entry.name]);
        }
        continue;
      }

      if (entry.isFile() && pageFileRegex.test(entry.name)) {
        const pathname = segments.length === 0 ? '/' : `/${segments.join('/')}`;
        if (!RECENTLY_REMOVED_PAGES.some(p => pathname.includes(`/${p}`))) {
          pathnames.add(normalizePathname(pathname));
        }
      }
    }
  };

  walk(appDir, []);

  const result = [...pathnames];
  if (result.length === 0) return ['/', '/hakkimizda', '/iletisim', '/referanslarimiz'];
  return result.sort();
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const getAbsPath = (relPath: string) => path.resolve(relPath);

  // --- 1. CORE PAGES ---
  const corePages: MetadataRoute.Sitemap = getStaticAppPathnames()
    .filter((p) => !isExcludedByRobots(p))
    .map((p) => ({
      url: toUrl(p),
      lastModified: now,
      changeFrequency: (p === '/' ? 'daily' : 'weekly') as 'daily' | 'weekly',
      priority: p === '/' ? 1 : 0.8,
    }));

  // --- 2. SERVICES ---
  const services: MetadataRoute.Sitemap = getMarkDownData(getAbsPath('src/data/services')).map((item) => ({
    url: toUrl(`/${item.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  // --- 3. BLOG POSTS ---
  const blogPosts: MetadataRoute.Sitemap = getMarkDownData(getAbsPath('src/data/blogs')).map((item) => ({
    url: toUrl(`/${item.slug}`),
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.7,
  }));

  // --- 4. CASE STUDIES ---
  const caseStudies: MetadataRoute.Sitemap = getMarkDownData(getAbsPath('src/data/case-study')).map((item) => ({
    url: toUrl(`/${item.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // --- 5. CUSTOMER REFERENCES ---
  const customers: MetadataRoute.Sitemap = getMarkDownData(getAbsPath('src/data/customer')).map((item) => ({
    url: toUrl(`/${item.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // Combine categories into a single ordered list
  const allEntries = [...corePages, ...services, ...blogPosts, ...caseStudies, ...customers];

  // Deduping by URL
  const uniqueEntries = Array.from(new Map(allEntries.map((e) => [e.url, e])).values());

  return uniqueEntries.filter((entry) => {
    try {
      const urlPath = new URL(entry.url).pathname;
      return !isExcludedByRobots(urlPath);
    } catch {
      return true;
    }
  });
}
