import { NextResponse } from 'next/server';
import getMarkDownData from '@/utils/getMarkDownData';
import fs from 'node:fs';
import path from 'node:path';
import { ROBOTS_DISALLOW, SITE_URL } from '../robots';

/**
 * Custom Sitemap XML Route Handler with XSL Support
 * Groups URLs by Category: Core, Services, Blog, Case Study, Customer.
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

export async function GET() {
    const now = new Date().toISOString();
    const getAbsPath = (relPath: string) => path.resolve(relPath);

    // 1. CORE
    const corePages = getStaticAppPathnames().filter(p => !isExcludedByRobots(p)).map(p => ({
        loc: toUrl(p), lastmod: now, changefreq: p === '/' ? 'daily' : 'weekly', priority: p === '/' ? '1.0' : '0.8'
    }));

    // 2. SERVICES
    const services = getMarkDownData(getAbsPath('src/data/services')).map(item => ({
        loc: toUrl(`/${item.slug}`), lastmod: now, changefreq: 'monthly', priority: '0.9'
    }));

    // 3. BLOG
    const blogPosts = getMarkDownData(getAbsPath('src/data/blogs')).map(item => ({
        loc: toUrl(`/${item.slug}`), lastmod: now, changefreq: 'daily', priority: '0.7'
    }));

    // 4. CASE STUDY
    const caseStudies = getMarkDownData(getAbsPath('src/data/case-study')).map(item => ({
        loc: toUrl(`/${item.slug}`), lastmod: now, changefreq: 'monthly', priority: '0.7'
    }));

    // 5. CUSTOMER
    const customers = getMarkDownData(getAbsPath('src/data/customer')).map(item => ({
        loc: toUrl(`/${item.slug}`), lastmod: now, changefreq: 'monthly', priority: '0.6'
    }));

    const allEntries = [...corePages, ...services, ...blogPosts, ...caseStudies, ...customers];
    const uniqueEntries = Array.from(new Map(allEntries.map(e => [e.loc, e])).values());

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${uniqueEntries.map(entry => `
  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`).join('')}
</urlset>`.trim();

    console.log('Sitemap generated with', uniqueEntries.length, 'entries');

    return new NextResponse(xml, {
        headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'X-Content-Type-Options': 'nosniff',
        },
    });
}
