import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Çerez Politikası | TanıtımX',
  description: 'TanıtımX çerez politikası. Web sitemizde kullanılan çerezler ve gizlilik tercihleri hakkında bilgi.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
