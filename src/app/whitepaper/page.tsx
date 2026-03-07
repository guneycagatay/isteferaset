import Client from '@/components/white-paper/Client';
import Hero from '@/components/white-paper/Hero';
import Research from '@/components/white-paper/Researchs';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Teknik Dokümanlar | TanıtımX',
  description: 'TanıtımX teknik dokümanları ve detaylı sektör analizleri.',
};

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-5">
      <Hero />
      <Research />
      <Client />
    </main>
  );
};

export default page;
