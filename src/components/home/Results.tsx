import { cn } from '@/utils/cn';
import Image from 'next/image';
import Marquee from 'react-fast-marquee';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

interface ResultCard {
  id: number;
  category: string;
  value: string;
  description: string;
  icon?: string;
}

const resultCards: ResultCard[] = [
  {
    id: 1,
    category: 'Web Sitesi',
    value: '+350',
    description: 'Güçlü altyapıyla hayallerinizdeki web sitesini sunuyoruz.',
    icon: '/images/icon-hand.png',
  },
  {
    id: 2,
    category: 'Reklam Danışmanlığı',
    value: '+150',
    description: 'KOBİ’lerin rakipleriyle yarışmasını sağlıyoruz.',
    icon: '/images/icon-thumbs.png',
  },
  {
    id: 3,
    category: 'Başarı Oranı',
    value: '%100',
    description: 'Sonuç odaklı dijital pazarlama stratejileri.',
    icon: '/images/icon-fist.png',
  },
  {
    id: 4,
    category: 'Sınırsız Kahve',
    value: 'Sınırsız',
    description: 'En büyük iş ortağımız kahvedir. Daima bekleriz.',
  },
  {
    id: 5,
    category: 'Ofis Ziyareti',
    value: 'İstanbul',
    description: 'Sizi ofisinizde ziyaret ederek yüz yüze görüşüyoruz.',
  },
];

const Results = () => {
  return (
    <RevealAnimation delay={0.1}>
      <section className="bg-background-2 dark:bg-background-5 relative pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
        <div className="main-container">
          <div className="mx-4 mb-[70px] space-y-14 text-center sm:mx-0 sm:text-left">
            <div className="space-y-3">
              <RevealAnimation delay={0.1}>
                <h2 className="text-secondary dark:text-accent">Merak Ettiğiniz Sonuçlar Olduğunu Biliyoruz</h2>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <p className="text-secondary/60 dark:text-accent/60">
                  Bizim en büyük referansımız bugüne kadar hizmet sunduğumuz danışanlarımızdır.
                </p>
              </RevealAnimation>
            </div>
            <RevealAnimation delay={0.3}>
              <div>
                <LinkButton
                  href="/iletisim"
                  className="btn btn-secondary dark:btn-transparent btn-md hover:btn-white">
                  Şimdi İletişime Geç
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>
        </div>
        <RevealAnimation delay={0.4}>
          <div className="relative">
            <div className="from-background-2 dark:from-background-5 absolute top-0 left-0 z-40 h-full w-[15%] bg-gradient-to-r to-transparent md:w-[20%]" />
            <div className="from-background-2 dark:from-background-5 absolute top-0 right-0 z-40 h-full w-[15%] bg-gradient-to-l to-transparent md:w-[20%]" />
            <Marquee>
              <div className="mb-14 flex items-center justify-center gap-8">
                {resultCards.map((result, index) => {
                  const isActive = index % 2 === 1;
                  return (
                    <div
                      key={result.id}
                      className={cn(
                        'relative z-0 flex min-h-[270px] min-w-[320px] flex-col justify-between gap-y-8 overflow-hidden rounded-[20px] p-8 sm:min-w-[360px]',
                        isActive ? 'bg-secondary dark:bg-background-8' : 'bg-white dark:bg-background-6',
                        index === 0 && 'ml-8',
                      )}>
                      <div
                        className={cn(
                          'pointer-events-none absolute -top-[107%] -right-[90%] -z-10 size-[500px] -rotate-[60deg] select-none',
                          isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-0',
                        )}>
                        <Image src="/images/ns-img-514.png" alt="gradient" width={500} height={500} />
                      </div>
                      <div className={cn(isActive && 'translate-y-[4px]')}>
                        <p
                          className={cn(
                            'mb-2 text-lg',
                            isActive ? 'text-white' : 'text-secondary/60 dark:text-accent/60',
                          )}>
                          {result.category}
                        </p>
                        <h3 className={cn(isActive ? 'text-ns-yellow' : 'text-secondary dark:text-accent')}>
                          {result.value}
                        </h3>
                      </div>
                      <p
                        className={cn(
                          isActive
                            ? 'text-accent/60 translate-y-[-6px] opacity-90'
                            : 'text-secondary/60 dark:text-accent/60',
                        )}>
                        {result.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Marquee>
          </div>
        </RevealAnimation>
      </section>
    </RevealAnimation>
  );
};

export default Results;
