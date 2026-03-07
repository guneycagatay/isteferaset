import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Ortalama Sepet Tutarı (AOV) Hesaplama | TanıtımX',
  description: 'E-ticaret sitenizin ortalama sepet tutarını (AOV) hesaplayın. Müşteri harcama analizini kolayca yapın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="ortalama-sepet-tutari-hesaplama" />
  </>;
}
