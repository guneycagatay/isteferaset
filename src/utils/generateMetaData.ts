import type { Metadata } from 'next';

export const DEFAULT_URL = 'https://tanitimx.com.tr/';
export const DEFAULT_TITLE = 'TanıtımX | Dijital Pazarlama & Web Tasarım Ajansı';
export const DEFAULT_DESCRIPTION =
  'TanıtımX, işletmenizi dijital dünyada öne çıkaran profesyonel web tasarım, SEO, Google Ads ve dijital pazarlama çözümleri sunar. Markanızı büyütmek için doğru adrestesiniz.';
export const DEFAULT_IMAGE_URL = '/images/og-image.png';

const defaultMetadata: Metadata = {
  metadataBase: new URL(DEFAULT_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  verification: {
    google: 'ujs3Ju425TiggYqQMX1hSE7uAlcFOS65K4F9Lf-wvrU',
  },
  openGraph: {
    type: 'website',
    siteName: 'TanıtımX',
    url: DEFAULT_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: DEFAULT_IMAGE_URL, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_IMAGE_URL],
  },
};

const generateMetadata = (title?: string, description?: string, canonicaUrl?: string, imageUrl?: string): Metadata => {
  return {
    ...defaultMetadata,
    title: title ?? defaultMetadata.title,
    description: description ?? defaultMetadata.description,
    alternates: {
      canonical: canonicaUrl,
    },
    openGraph: {
      ...defaultMetadata.openGraph,
      title: title ?? defaultMetadata.openGraph?.title,
      description: description ?? defaultMetadata.openGraph?.description,
      url: canonicaUrl ?? defaultMetadata.openGraph?.url,
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630 }] : defaultMetadata.openGraph?.images,
    },
    twitter: {
      ...defaultMetadata.twitter,
      title: title ?? defaultMetadata.twitter?.title,
      description: description ?? defaultMetadata.twitter?.description,
      images: imageUrl ? [imageUrl] : defaultMetadata.twitter?.images,
    },
  };
};

export { defaultMetadata, generateMetadata };
