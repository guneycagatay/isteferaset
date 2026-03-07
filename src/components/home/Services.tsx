import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const Services = () => {
  return (
    <RevealAnimation delay={0.1}>
      <section className="relative overflow-hidden pt-14 pb-[220px] sm:pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
        <figure className="absolute top-0 right-0 -z-10 aspect-square w-full max-w-[800px] opacity-10 blur-3xl">
          <Image src="/images/bg-abstract.jpg" alt="bg" fill className="object-cover" />
        </figure>
        <div className="main-container">
          <div className="flex flex-col items-start justify-center max-md:gap-y-18 md:flex-row md:justify-between md:gap-x-[120px]">
            {/* Left: Intro */}
            <div className="lg:sticky lg:top-28 w-full max-w-xl">
              <RevealAnimation delay={0.1}>
                <span className="badge badge-cyan mb-5 inline-flex">Hizmetlerimiz</span>
              </RevealAnimation>
              <div className="mb-14 space-y-4">
                <RevealAnimation delay={0.2}>
                  <h2 className="dark:text-white">İşletmeler İçin Dijital Satış Sistemleri Kuruyoruz</h2>
                </RevealAnimation>
                <RevealAnimation delay={0.3}>
                  <p className="max-w-[512px] text-secondary/70 dark:text-white/70">
                    TanıtımX olarak sunduğumuz hizmetler aslında tek bir amaca hizmet eder: işletmelere müşteri kazandırmak.
                  </p>
                </RevealAnimation>
              </div>
              <RevealAnimation delay={0.4}>
                <div>
                  <LinkButton
                    href="/services"
                    className="btn btn-secondary hover:btn-white dark:btn-transparent btn-md">
                    Tüm Hizmetleri Gör
                  </LinkButton>
                </div>
              </RevealAnimation>
            </div>

            {/* Right: Features Grid */}
            <div className="w-full max-w-2xl lg:max-w-none">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <RevealAnimation delay={0.4} direction="up" offset={30}>
                  <div className="border-stroke-8/20 dark:border-stroke-5 bg-background-2 dark:bg-background-8 relative z-0 flex h-[240px] flex-col items-center justify-between overflow-hidden rounded-[24px] border p-8 text-center transition-transform hover:-translate-y-1">
                    <div className="inline-block mb-4">
                      <span className="icon-web-design text-secondary dark:text-accent text-[40px]"> </span>
                    </div>
                    <div>
                      <h3 className="text-heading-6 mb-2 font-semibold dark:text-white">Müşteri Getiren Web Siteleri</h3>
                      <p className="text-secondary/70 dark:text-white/70 text-sm">
                        Bir web sitesi sadece güzel görünmek için yapılmaz. Güven oluşturur, kullanıcıyı yönlendirir ve müşteriye dönüşür.
                      </p>
                    </div>
                  </div>
                </RevealAnimation>

                <RevealAnimation delay={0.5} direction="up" offset={30}>
                  <div className="border-stroke-8/20 dark:border-stroke-5 bg-background-2 dark:bg-background-8 relative z-0 flex h-[240px] flex-col items-center justify-between overflow-hidden rounded-[24px] border p-8 text-center transition-transform hover:-translate-y-1">
                    <div className="inline-block mb-4">
                      <span className="icon-megaphone text-secondary dark:text-accent text-[40px]"> </span>
                    </div>
                    <div>
                      <h3 className="text-heading-6 mb-2 font-semibold dark:text-white">Google Reklamları</h3>
                      <p className="text-secondary/70 dark:text-white/70 text-sm">
                        Sizi zaten arayan müşterilerin karşısına çıkmanızı sağlıyoruz. Doğru strateji ile en güçlü müşteri kazanma kanalınız olabilir.
                      </p>
                    </div>
                  </div>
                </RevealAnimation>

                <RevealAnimation delay={0.6} direction="up" offset={30}>
                  <div className="border-stroke-8/20 dark:border-stroke-5 bg-background-2 dark:bg-background-8 relative z-0 flex h-[240px] flex-col items-center justify-between overflow-hidden rounded-[24px] border p-8 text-center transition-transform hover:-translate-y-1">
                    <div className="inline-block mb-4">
                      <span className="icon-search text-secondary dark:text-accent text-[40px]"> </span>
                    </div>
                    <div>
                      <h3 className="text-heading-6 mb-2 font-semibold dark:text-white">SEO Çalışmaları</h3>
                      <p className="text-secondary/70 dark:text-white/70 text-sm">
                        Arama motorlarında üst sıralarda yer alarak işletmenizin sürekli müşteri kazanmasını sağlıyoruz. Uzun vadeli büyümenin temelidir.
                      </p>
                    </div>
                  </div>
                </RevealAnimation>

                <RevealAnimation delay={0.7} direction="up" offset={30}>
                  <div className="border-stroke-8/20 dark:border-stroke-5 bg-background-2 dark:bg-background-8 relative z-0 flex h-[240px] flex-col items-center justify-between overflow-hidden rounded-[24px] border p-8 text-center transition-transform hover:-translate-y-1">
                    <div className="inline-block mb-4">
                      <span className="icon-hierarchy text-secondary dark:text-accent text-[40px]"> </span>
                    </div>
                    <div>
                      <h3 className="text-heading-6 mb-2 font-semibold dark:text-white">Dijital Süreç Sistemleri</h3>
                      <p className="text-secondary/70 dark:text-white/70 text-sm">
                        Teklif sistemleri, otomasyon çözümleri ve satış odaklı altyapılar kurarak işletmenizin süreçlerini kolaylaştırıyoruz.
                      </p>
                    </div>
                  </div>
                </RevealAnimation>
              </div>
            </div>
          </div>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default Services;
