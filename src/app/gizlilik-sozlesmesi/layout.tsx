import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Gizlilik Sözleşmesi | TanıtımX',
  description: 'TanıtımX gizlilik sözleşmesi. Kişisel verilerinizin korunması ve işlenmesi hakkında detaylı bilgi.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
