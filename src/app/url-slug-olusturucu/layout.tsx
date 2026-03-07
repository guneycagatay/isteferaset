import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'URL Slug Oluşturucu | SEO Dostu Link Aracı | TanıtımX',
  description: "Sayfa başlıklarınızı SEO dostu URL slug'larına dönüştürün. Türkçe karakter desteği ile otomatik link oluşturucu.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="url-slug-olusturucu" />
  </>;
}
