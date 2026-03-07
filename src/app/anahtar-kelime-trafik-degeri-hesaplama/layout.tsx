import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Anahtar Kelime Trafik Değeri Hesaplama | TanıtımX',
  description: 'Belirli bir anahtar kelimenin getirebileceği ziyaretçi ve potansiyel değerini ölçün.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="anahtar-kelime-trafik-degeri-hesaplama" />
  </>;
}
