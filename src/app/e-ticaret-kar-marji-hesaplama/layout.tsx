import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'E-Ticaret Kar Marjı Hesaplama | TanıtımX',
  description: 'E-ticaret kar marjı hesaplama aracı. Ürün satışlarından elde edeceğiniz net karı ve yüzdeliğini anında hesaplayın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="e-ticaret-kar-marji-hesaplama" />
  </>;
}
