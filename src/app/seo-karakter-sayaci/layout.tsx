import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'SEO Karakter Sayacı | Meta Title & Description Kontrolü | TanıtımX',
  description: 'Meta başlık ve açıklama uzunluklarını Google standartlarına göre kontrol edin. Ücretsiz SEO karakter sayacı.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="seo-karakter-sayaci" />
  </>;
}
