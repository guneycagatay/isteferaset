import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Dönüşüm Oranı Hesaplama | Conversion Rate | TanıtımX',
  description: 'Web sitenizin dönüşüm oranını hesaplayın. Ziyaretçilerin ne kadarının hedeflenen aksiyonu gerçekleştirdiğini görün.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="donusum-orani-hesaplama" />
  </>;
}
