import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'ROAS Hesaplama Aracı | Reklam Getirisi Ölçme | TanıtımX',
  description: 'ROAS hesaplama aracı ile reklam harcamalarınızın getirisini anında ölçün. Google Ads ve Meta Ads kampanya performansınızı analiz edin.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="roas-hesaplama" />
  </>;
}
