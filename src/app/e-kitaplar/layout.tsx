import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'E-Kitaplar | Ücretsiz Dijital Kaynaklar | TanıtımX',
  description: 'TanıtımX ücretsiz e-kitaplar ve dijital kaynaklar. Dijital pazarlama, SEO ve web tasarım rehberleri.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
