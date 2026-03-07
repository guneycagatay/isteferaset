import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Kar Marjı Hesaplama Aracı | TanıtımX',
  description: 'Kar marjı hesaplama aracı ile brüt ve net kar marjınızı anında hesaplayın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="kar-marji-hesaplama" />
  </>;
}
