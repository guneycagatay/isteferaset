import { Metadata } from 'next';
import { defaultMetadata } from '@/utils/generateMetaData';

export const metadata: Metadata = {
    ...defaultMetadata,
    title: 'QR Menü Hizmeti | Restoran & Kafe QR Kod Menü | TanıtımX',
    description: 'Stabil ve kullanımı kolay QR menü hizmeti. Restoran, kafe ve otel işletmeleri için temassız dijital menü çözümü. Anahtar teslim kurulum ve 7/24 destek.',
};

export default function QrMenuLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
