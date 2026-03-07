import BlogShowcase from '@/components/blog/BlogShowcase';
import FeaturedBlog from '@/components/blog/FeaturedBlog';
import CTA from '@/components/shared/cta/CTA';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Ansiklopedi & Dijital Sözlük | Blog | TanıtımX',
  description: 'Dijital pazarlama, SEO, web tasarım ve yapay zeka dünyasına dair güncel yazılar, rehberler ve sözlük içerikleri. Bilgi birikiminizi TanıtımX ile güçlendirin.',
};

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <BlogShowcase />
    </main>
  );
};

export default page;
