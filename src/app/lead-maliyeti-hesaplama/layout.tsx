import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Lead Maliyeti (CPL) Hesaplama | TanıtımX',
  description: 'Potansiyel müşteri başına ödediğiniz reklam maliyetini (CPL) anında hesaplayın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="lead-maliyeti-hesaplama" />
  </>;
}
