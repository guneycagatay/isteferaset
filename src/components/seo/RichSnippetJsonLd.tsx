'use client';

import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, DEFAULT_URL } from '@/utils/generateMetaData';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

const toBaseUrl = (value: string) => value.replace(/\/+$/, '');

const CONTRACT_PATHNAMES = new Set([
  '/privacy-policy',
  '/terms-conditions',
  '/gizlilik-sozlesmesi',
  '/kvkk-aydinlatma-metni',
  '/cerez-politikasi',
  '/gdpr',
  '/legal',
  '/refund-policy',
  '/affiliate-policy',
]);

const isCalculatorPath = (pathname: string) => {
  if (pathname === '/hesaplama-araclari') {
    return true;
  }

  // Tool pages (heuristics based on slugs)
  const lowered = pathname.toLowerCase();
  if (lowered.includes('hesaplama')) {
    return true;
  }
  if (lowered.includes('hesaplayici')) {
    return true;
  }
  if (lowered.includes('sayaci')) {
    return true;
  }
  if (lowered.includes('tahmin-araci')) {
    return true;
  }
  if (lowered === '/url-slug-olusturucu') {
    return true;
  }
  if (lowered === '/seo-karakter-sayaci') {
    return true;
  }
  if (lowered === '/yuzde-hesaplayici') {
    return true;
  }
  return false;
};

const shouldExcludeFromRichSnippets = (pathname: string) => {
  if (CONTRACT_PATHNAMES.has(pathname)) {
    return true;
  }
  if (isCalculatorPath(pathname)) {
    return true;
  }
  return false;
};

export default function RichSnippetJsonLd() {
  const pathname = usePathname() ?? '/';

  const jsonLd = useMemo(() => {
    if (shouldExcludeFromRichSnippets(pathname)) {
      return null;
    }

    const baseUrl = toBaseUrl(process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_URL);
    const pageUrl = `${baseUrl}${pathname === '/' ? '' : pathname}`;

    const organizationId = `${baseUrl}#organization`;
    const websiteId = `${baseUrl}#website`;
    const webPageId = `${pageUrl}#webpage`;

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': organizationId,
          name: 'TanıtımX',
          url: baseUrl,
          logo: {
            '@type': 'ImageObject',
            url: `${baseUrl}/images/logo-header.png`,
          },
        },
        {
          '@type': 'WebSite',
          '@id': websiteId,
          url: baseUrl,
          name: 'TanıtımX',
          inLanguage: 'tr-TR',
          publisher: { '@id': organizationId },
        },
        {
          '@type': 'WebPage',
          '@id': webPageId,
          url: pageUrl,
          name: DEFAULT_TITLE,
          description: DEFAULT_DESCRIPTION,
          inLanguage: 'tr-TR',
          isPartOf: { '@id': websiteId },
          about: { '@id': organizationId },
        },
      ],
    };
  }, [pathname]);

  if (!jsonLd) {
    return null;
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
