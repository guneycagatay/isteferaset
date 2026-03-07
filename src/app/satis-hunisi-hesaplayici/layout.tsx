import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Satış Hunisi Hesaplayıcı | Funnel Analizi | TanıtımX',
  description: 'Pazarlama huninizin her aşamasındaki kayıp ve kazanım oranlarını analiz edin.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="satis-hunisi-hesaplayici" />
  </>;
}
