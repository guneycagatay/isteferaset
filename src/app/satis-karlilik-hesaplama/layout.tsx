import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Satış Karlılık Hesaplama | TanıtımX',
  description: 'Satış karlılık hesaplama aracı. Yatırım maliyeti sonrası net karlılığınızı anında çıkarın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="satis-karlilik-hesaplama" />
  </>;
}
