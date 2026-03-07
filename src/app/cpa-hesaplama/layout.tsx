import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'CPA Hesaplama | Müşteri Edinme Maliyeti | TanıtımX',
  description: 'CPA (Cost Per Acquisition) hesaplama aracı. Müşteri edinme maliyetinizi anında öğrenin.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="cpa-hesaplama" />
  </>;
}
