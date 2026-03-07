import Blog from '@/components/home/Blog';
import Hero from '@/components/home/Hero';
import Results from '@/components/home/Results';
import Services from '@/components/home/Services';
import Steps from '@/components/home/Steps';
import ToolsHub from '@/components/home/ToolsHub';
import WhyUs from '@/components/home/WhyUs';
import BrandMarquee from '@/components/shared/BrandMarquee';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'TanıtımX | Dijital Pazarlama & Web Tasarım Ajansı',
  description: 'TanıtımX, işletmenizi dijital dünyada öne çıkaran profesyonel web tasarım, SEO, Google Ads ve dijital pazarlama çözümleri sunar. Markanızı büyütmek için doğru adrestesiniz.',
};

const page = () => {
  return (
    <main className="bg-white dark:bg-black">
      <Hero />
      <Services />
      <Steps />
      <WhyUs />
      <Results />
      <ToolsHub />
      <Blog />
    </main>
  );
};

export default page;
