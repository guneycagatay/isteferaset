import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'İndirim Hesaplama Aracı | TanıtımX',
  description: 'Online indirim hesaplama aracı. İndirimli fiyatı, tasarruf tutarını ve indirim yüzdesini kolayca hesaplayın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="indirim-hesaplama" />
  </>;
}
