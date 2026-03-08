import { MetadataRoute } from 'next';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tanitimx.com').replace(/\/+$/, '');

export const ROBOTS_DISALLOW: string[] = [
  '/karargah/',
  '/login',
  '/signup',
  '/documentation/',
  '/analytics/',
  '/integration/',
  '/legal/',
  '/support/',
  '/process/',
  '/brandkit/',
  '/case-study/',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ROBOTS_DISALLOW,
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
