import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

interface FeatureItem {
  id: number;
  icon: string;
  title: string;
  description: string;
  side: 'left' | 'right';
}

const featureItems: FeatureItem[] = [
  {
    id: 1,
    icon: 'ns-shape-15',
    title: 'Büyüme Odaklı Yaklaşım',
    description: 'Her proje bir tasarım işi değil, bir büyüme projesidir.',
    side: 'left',
  },
  {
    id: 2,
    icon: 'ns-shape-24',
    title: 'Katma Değer',
    description: 'Yaptığımız her çalışma işletmeye gerçek bir fayda sağlamalıdır.',
    side: 'left',
  },
  {
    id: 3,
    icon: 'ns-shape-9',
    title: 'Uzun Vadeli İş Birliği',
    description: 'TanıtımX projeleri tek seferlik işler değil, büyüme ortaklıklarıdır.',
    side: 'left',
  },
  {
    id: 4,
    icon: 'ns-shape-7',
    title: 'Büyüme Sistemi',
    description: 'Birçok ajans sadece hizmet verir; biz işletmeler için çalışan sistemler kurarız.',
    side: 'right',
  },
  {
    id: 5,
    icon: 'ns-shape-34',
    title: 'Müşteri Kazanımı',
    description: 'En değerli şey yeni müşteriler kazanmak ve satışları artırmaktır.',
    side: 'right',
  },
  {
    id: 6,
    icon: 'ns-shape-36',
    title: 'Sonuç Odaklılık',
    description: 'Web sitesinin güzel görünmesi değil, müşteri getirmesi önceliklidir.',
    side: 'right',
  },
];

const WhyUs = () => {
  const leftFeatures = featureItems.filter((item) => item.side === 'left');
  const rightFeatures = featureItems.filter((item) => item.side === 'right');

  return (
    <RevealAnimation delay={0.1}>
      <section className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
        <div className="main-container">
          <div className="bg-secondary relative z-10 overflow-hidden rounded-4xl px-6 py-[42px] sm:px-14">
            <RevealAnimation delay={0.1} direction="right" offset={100}>
              <figure className="pointer-events-none absolute -top-[44%] -right-[120%] -z-10 size-[1060px] -rotate-[290deg] select-none sm:-top-[35%] sm:-right-[100%] sm:-rotate-[260deg] md:-top-[78%] md:-right-[104%] lg:-top-[78%] lg:-right-[74%] xl:-top-[58%] xl:-right-[54%]">
                <Image src="/images/ns-img-498.png" alt="gradient" width={1060} height={1060} />
              </figure>
            </RevealAnimation>
            <div className="relative z-10 space-y-[70px]">
              <div className="space-y-7 text-center md:w-full md:text-left">
                <div className="space-y-3 md:w-full">
                  <RevealAnimation delay={0.2}>
                    <div>
                      <span className="badge badge-cyan mb-5">FELSEFEMİZ</span>
                      <h2 className="text-accent max-w-[571px]">TanıtımX Bir Ajans Değil, Bir Büyüme Sistemidir</h2>
                    </div>
                  </RevealAnimation>
                  <RevealAnimation delay={0.3}>
                    <p className="text-accent/60 max-w-[448px] md:w-full">
                      İşletmeler için çalışan dijital sistemler kurmak bizim temel amacımızdır. Satışları artıran ve süreçleri kolaylaştıran çözümler üretiyoruz.
                    </p>
                  </RevealAnimation>
                </div>
                <RevealAnimation delay={0.4}>
                  <div>
                    <LinkButton href="/about" className="btn btn-dark btn-md hover:btn-white">
                      İletişime Geç
                    </LinkButton>
                  </div>
                </RevealAnimation>
              </div>

              <div className="mx-auto flex max-w-[1178px] flex-col items-center justify-between gap-y-8 sm:gap-x-8 sm:gap-y-0 md:flex-row">
                <div className="max-w-[300px] space-y-8 md:w-full">
                  {leftFeatures.map((feature, index) => (
                    <RevealAnimation key={feature.id} delay={0.5 + index * 0.1} direction="left">
                      <div className="space-y-4">
                        <div className="inline-block overflow-hidden">
                          <span className={`${feature.icon} text-accent text-[36px]`}> </span>
                        </div>
                        <div>
                          <h3 className="text-tagline-1 text-accent font-medium">{feature.title}</h3>
                          <p className="text-tagline-2 text-accent/60">{feature.description}</p>
                        </div>
                      </div>
                    </RevealAnimation>
                  ))}
                </div>

                <RevealAnimation delay={0.4} offset={100}>
                  <figure className="order-last rounded-2xl md:order-none md:w-full md:max-w-[350px] lg:max-w-[400px] xl:max-w-[480px]">
                    <Image
                      src="/images/whyus-feature.webp"
                      alt="TanıtımX büyüme odaklı yaklaşım"
                      className="rounded-2xl"
                      width={480}
                      height={400}
                    />
                  </figure>
                </RevealAnimation>

                <div className="max-w-[300px] space-y-8 md:w-full">
                  {rightFeatures.map((feature, index) => (
                    <RevealAnimation key={feature.id} delay={0.5 + index * 0.1} direction="right">
                      <div className="space-y-3">
                        <div className="inline-block overflow-hidden">
                          <span className={`${feature.icon} text-accent text-[36px]`}> </span>
                        </div>
                        <div>
                          <h3 className="text-tagline-1 text-accent font-medium">{feature.title}</h3>
                          <p className="text-tagline-2 text-accent/60">{feature.description}</p>
                        </div>
                      </div>
                    </RevealAnimation>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default WhyUs;
