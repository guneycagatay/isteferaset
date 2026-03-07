import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Ürün Satış Fiyatı Hesaplama | TanıtımX',
  description: 'Hedeflediğiniz kar marjına ulaşmak için ideal ürün satış fiyatını belirleyin. Ücretsiz fiyatlandırma aracı.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="urun-satis-fiyati-hesaplama" />
  </>;
}
