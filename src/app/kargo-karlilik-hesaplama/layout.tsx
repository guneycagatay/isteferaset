import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Kargo Karlılık Hesaplama | TanıtımX',
  description: 'Kargo ücretleri ve desi maliyetlerinin kar marjınıza etkisini analiz edin. Ücretsiz kargo karlılık hesaplama aracı.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="kargo-karlilik-hesaplama" />
  </>;
}
