import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';
import CalculatorSeoSection from '@/components/calculators/CalculatorSeoSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Reklam ROI Hesaplama | Yatırım Getirisi | TanıtımX',
  description: 'Reklam yatırımınızın net kârlılık oranını (ROI) profesyonelce hesaplayın.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <CalculatorSeoSection slug="reklam-roi-hesaplama" />
  </>;
}
