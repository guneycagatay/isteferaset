import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Landing Page Dönüşüm Hesaplama | TanıtımX',
  description: 'Varış sayfanızın etkileşim gücünü ve dönüşüm verimliliğini ölçün.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="landing-page-donusum-hesaplama" />
  </>;
}
