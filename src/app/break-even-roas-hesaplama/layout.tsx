import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Break Even ROAS Hesaplama | TanıtımX',
  description: 'Reklamlarınızda zarar etmemek için gereken minimum ROAS değerini hesaplayın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="break-even-roas-hesaplama" />
  </>;
}
