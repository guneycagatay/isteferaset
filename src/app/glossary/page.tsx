import CardsShow from '@/components/glossary/CardsShow';
import Heading from '@/components/glossary/Heading';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Dijital Pazarlama Sözlüğü | TanıtımX',
  description: 'Dijital pazarlama, SEO ve web tasarım terimlerini açıklayan kapsamlı sözlük.',
};

const page = () => {
  return (
    <main className="bg-background-2 dark:bg-background-7">
      <Heading />
      <CardsShow />
    </main>
  );
};

export default page;
