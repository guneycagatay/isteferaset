import GdprContent from '@/components/gdpr/GdprContent';
import CTA from '@/components/shared/cta/CTA';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'KVKK & Çerez Politikası | TanıtımX',
  description: 'TanıtımX KVKK uyumluluğu ve çerez politikası. Kişisel verilerin korunması kanunu kapsamındaki haklarınızı öğrenin.',
};

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-6">
      <GdprContent />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeClass="badge-yellow-v2"
        badgeText="Get Started"
        ctaHeading="Ready to start earning with TanıtımX?"
        description="If you have any questions, feel free to reach out to our team."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Get started"
      />
    </main>
  );
};

export default page;
