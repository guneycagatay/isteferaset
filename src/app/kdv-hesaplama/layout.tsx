import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'KDV Hesaplama Aracı | KDV Ekle & Çıkar | TanıtımX',
  description: 'Online KDV hesaplama aracı. KDV ekle, KDV çıkar veya sadece vergi tutarını kolayca hesaplayın. Ücretsiz ve anlık sonuç.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="kdv-hesaplama" />
  </>;
}
