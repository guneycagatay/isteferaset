import { MetadataRoute } from 'next';
import getMarkDownData from '@/utils/getMarkDownData';
import fs from 'node:fs';
import path from 'node:path';
import { ROBOTS_DISALLOW, SITE_URL } from './robots';

const BASE_URL = SITE_URL;

const isDynamicSegment = (segment: string) => segment.startsWith('[') && segment.endsWith(']');
const isRouteGroup = (segment: string) => segment.startsWith('(') && segment.endsWith(')');

const normalizePathname = (pathname: string) => {
  if (!pathname.startsWith('/')) {
    pathname = `/${pathname}`;
  }
  pathname = pathname.replace(/\/{2,}/g, '/');
  if (pathname !== '/' && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }
  return pathname;
};

const toUrl = (pathname: string) => `${BASE_URL}${normalizePathname(pathname)}`;

const isExcludedByRobots = (pathname: string) => {
  const normalized = normalizePathname(pathname);

  return ROBOTS_DISALLOW.some((rawRule) => {
    const rule = normalizePathname(rawRule);
    if (rule === '/') {
      return true;
    }
    if (normalized === rule) {
      return true;
    }
    return normalized.startsWith(`${rule}/`);
  });
};

const guessChangeFrequency = (pathname: string): MetadataRoute.Sitemap[number]['changeFrequency'] => {
  if (pathname === '/') {
    return 'daily';
  }
  if (pathname === '/blog' || pathname.startsWith('/blog/')) {
    return 'daily';
  }
  if (pathname.includes('hesaplama') || pathname.includes('arac')) {
    return 'weekly';
  }
  return 'monthly';
};

const guessPriority = (pathname: string): number => {
  if (pathname === '/') {
    return 1;
  }
  if (pathname === '/blog') {
    return 0.9;
  }
  if (pathname === '/hesaplama-araclari') {
    return 0.9;
  }
  return 0.7;
};

const getStaticAppPathnames = (): string[] => {
  const appDir = path.join(process.cwd(), 'src', 'app');
  const pageFileRegex = /^page\.(t|j)sx?$/;
  const pathnames = new Set<string>();

  const walk = (dir: string, segments: string[]) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) {
        continue;
      }

      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name.startsWith('@')) {
          continue; // parallel routes
        }
        if (isDynamicSegment(entry.name)) {
          continue; // can't enumerate
        }

        if (isRouteGroup(entry.name)) {
          walk(fullPath, segments);
          continue;
        }

        walk(fullPath, [...segments, entry.name]);
        continue;
      }

      if (!entry.isFile()) {
        continue;
      }
      if (!pageFileRegex.test(entry.name)) {
        continue;
      }

      const pathname = segments.length === 0 ? '/' : `/${segments.join('/')}`;
      pathnames.add(normalizePathname(pathname));
    }
  };

  if (fs.existsSync(appDir)) {
    walk(appDir, []);
  }
  return [...pathnames].sort();
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // 1) Static routes (auto-discovered from `src/app/**/page.*`)
  const staticPathnames = getStaticAppPathnames().filter((pathname) => !isExcludedByRobots(pathname));
  const staticRoutes: MetadataRoute.Sitemap = staticPathnames.map((pathname) => ({
    url: toUrl(pathname),
    lastModified: now,
    changeFrequency: guessChangeFrequency(pathname),
    priority: guessPriority(pathname),
  }));

  // 2) Dynamic routes from markdown (used by `src/app/[slug]/page.tsx`)
  const markdownRoutes: MetadataRoute.Sitemap = [
    ...getMarkDownData('src/data/blogs').map((post) => ({
      url: toUrl(`/${post.slug}`),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...getMarkDownData('src/data/services').map((service) => ({
      url: toUrl(`/${service.slug}`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...getMarkDownData('src/data/case-study').map((caseStudy) => ({
      url: toUrl(`/${caseStudy.slug}`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...getMarkDownData('src/data/customer').map((customer) => ({
      url: toUrl(`/${customer.slug}`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ].filter((entry) => !isExcludedByRobots(new URL(entry.url).pathname));

  // 3) Combine + dedupe
  const byUrl = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of [...staticRoutes, ...markdownRoutes]) {
    byUrl.set(entry.url, entry);
  }

  return [...byUrl.values()];
}
