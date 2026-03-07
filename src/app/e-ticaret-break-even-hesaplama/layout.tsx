import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'E-Ticaret Break Even Hesaplama | Başabaş Noktası | TanıtımX',
  description: 'E-ticarette başabaş noktanızı hesaplayın. Zarar etmeyi bırakıp kâra geçeceğiniz satış miktarını öğrenin.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="e-ticaret-break-even-hesaplama" />
  </>;
}
