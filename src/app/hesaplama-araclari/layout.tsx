import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';

export const metadata: Metadata = {
    ...defaultMetadata,
    title: 'Hesaplama Araçları | Ücretsiz Dijital Pazarlama Araçları | TanıtımX',
    description: 'SEO, e-ticaret, dijital pazarlama ve finans için ücretsiz hesaplama araçları. ROAS, KDV, kar marjı, dönüşüm oranı ve daha fazlasını kolayca hesaplayın.',
};

export default function HesaplamaAraclariLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
