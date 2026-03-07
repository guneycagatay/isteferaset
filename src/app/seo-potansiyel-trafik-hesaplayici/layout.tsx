import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Potansiyel Trafik Hesaplayıcı | SEO Aracı | TanıtımX',
  description: 'Google sıralamalarında yükselerek kazanacağınız potansiyel trafik artışını önceden hesaplayın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="seo-potansiyel-trafik-hesaplayici" />
  </>;
}
