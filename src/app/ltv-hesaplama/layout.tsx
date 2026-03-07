import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Müşteri Ömür Boyu Değeri (LTV) Hesaplama | TanıtımX',
  description: 'Müşteri yaşam boyu değerini (Customer Lifetime Value) hesaplayın. Müşterilerinizin uzun vadeli değerini öğrenin.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="ltv-hesaplama" />
  </>;
}
