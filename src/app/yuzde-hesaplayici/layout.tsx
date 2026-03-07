import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Yüzde Hesaplayıcı | Online Yüzde Hesaplama | TanıtımX',
  description: 'Yüzde hesaplama aracı. Artış oranı, indirim yüzdesi ve oransal değerleri kolayca hesaplayın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="yuzde-hesaplayici" />
  </>;
}
