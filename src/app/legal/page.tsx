import Content from '@/components/legal-notice/Content';
import Hero from '@/components/legal-notice/Hero';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Yasal Bildirim | TanıtımX',
  description: 'TanıtımX yasal bildirim sayfası. Şirket bilgileri, telif hakları ve yasal sorumluluk beyanları.',
};

const page = () => {
  return (
    <main className="dark:bg-background-7 bg-white">
      <Hero />
      <Content />
    </main>
  );
};
export default page;
