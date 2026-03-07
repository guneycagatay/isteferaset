import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'WhatsApp Lead Değer Hesaplama | TanıtımX',
  description: 'WhatsApp üzerinden gelen taleplerin işletmeniz için maddi karşılığını hesaplayın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="whatsapp-lead-deger-hesaplama" />
  </>;
}
