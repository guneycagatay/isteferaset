import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'KVKK Aydınlatma Metni | TanıtımX',
  description: 'TanıtımX KVKK aydınlatma metni. Kişisel verilerin korunması kanunu kapsamındaki haklarınız.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
