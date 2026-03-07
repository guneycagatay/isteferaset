import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'SEO Trafik Değeri Hesaplama | TanıtımX',
  description: 'Organik trafiğinizin parasal değerini hesaplayın. SEO yatırımınızın reklam karşılığını öğrenin.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="seo-trafik-degeri-hesaplama" />
  </>;
}
