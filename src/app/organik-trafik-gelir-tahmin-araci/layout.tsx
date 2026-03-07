import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Organik Trafik Gelir Tahmini Aracı | TanıtımX',
  description: 'SEO çalışmalarınızın yarattığı trafiğin parasal karşılığını tahmin edin. Ücretsiz gelir tahmin aracı.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="organik-trafik-gelir-tahmin-araci" />
  </>;
}
