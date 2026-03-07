import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Pazaryeri Komisyon Hesaplama | Trendyol & Hepsiburada | TanıtımX',
  description: 'Trendyol, Hepsiburada gibi pazaryerlerinin komisyon oranlarını hesaplayın. Net kazancınızı görün.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="komisyon-hesaplama" />
  </>;
}
