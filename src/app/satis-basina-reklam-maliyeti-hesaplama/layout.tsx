import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Satış Başına Reklam Maliyeti (CPS) | TanıtımX',
  description: 'Her başarılı satış için ödediğiniz reklam maliyetini (CPA/CPS) anında hesaplayın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="satis-basina-reklam-maliyeti-hesaplama" />
  </>;
}
