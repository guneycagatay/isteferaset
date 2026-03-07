import RevealAnimation from '@/components/animation/RevealAnimation';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Referanslarımız | Müşterilerimiz & Projelerimiz | TanıtımX',
  description: 'TanıtımX olarak birlikte çalıştığımız markalar ve başarılı projelerimizi keşfedin. Güvenilir iş ortaklıklarımız ile fark yaratıyoruz.',
};

const ReferanslarimizPage = () => {

  // Buraya yüzlerce logo ekleyebilirsiniz. Sadece objeleri çoğaltın.
  // Örnek resim ekleme şablonu: { id: 1, name: 'Firma Adı', src: '/images/logolar/logo-1.png' }
  const logos = Array.from({ length: 24 }, (_, i) => ({
    id: i + 1,
    name: `İş Ortağı ${i + 1}`,
  }));

  return (
    <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[150px] pb-[100px]">
      <div className="main-container">

        {/* Header Section */}
        <div className="mb-20 space-y-6 text-center max-w-4xl mx-auto">
          <RevealAnimation delay={0.1}>
            <span className="badge badge-cyan mb-5 inline-flex">Referanslarımız</span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h1 className="text-heading-2 md:text-heading-1 font-semibold dark:text-white">
              Referanslarımız <span className="text-secondary dark:text-accent">Birlikte Büyüdüğümüz</span> İş Ortaklarımız
            </h1>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <p className="text-lg md:text-xl text-secondary/70 dark:text-white/70 mt-6 max-w-2xl mx-auto">
              Web tasarım, Google reklamları, Pazarlama otomasyonları ve hizmet sunduğumuz referanslarımız.
            </p>
          </RevealAnimation>
        </div>

        {/* Logo Grid Section */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {Array.from({ length: 24 }).map((_, index) => (
            <RevealAnimation key={index} delay={0.1 + (index % 6) * 0.05} direction="up" offset={20}>
              <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 aspect-[4/3] rounded-[24px] flex items-center justify-center p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.03),inset_0_1px_2px_rgba(255,255,255,0.7)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.2),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.08)] group overflow-hidden relative">
                <Image
                  src={`/images/brand/b${index + 1}.png`}
                  alt={`Referans Logo ${index + 1}`}
                  fill
                  className="object-contain p-6 md:p-8 grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 dark:invert"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 16vw"
                />
              </div>
            </RevealAnimation>
          ))}
        </div>

        {/* Call To Action Box (Glassmorphism) */}
        <div className="mt-24">
          <RevealAnimation delay={0.3} direction="up" offset={30}>
            <div className="bg-gradient-to-br from-secondary/90 to-secondary/70 dark:from-background-8/90 dark:to-background-8/70 backdrop-blur-2xl border border-white/10 dark:border-white/5 w-full max-w-4xl mx-auto rounded-[32px] p-10 md:p-14 shadow-[0_8px_32px_0_rgba(0,0,0,0.1),inset_0_1px_2px_rgba(255,255,255,0.1)] text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.2)]">
              <h2 className="text-heading-4 mb-4 text-white">Sizi de Aramızda Görmek İsteriz</h2>
              <p className="text-lg leading-relaxed text-white/80 mb-8 max-w-2xl mx-auto">
                İşletmenizin dijital dünyada hak ettiği yere ulaşması ve sürdürülebilir bir büyüme ivmesi yakalaması için uzman ekibimizle tanışın.
              </p>
              <a href="https://wa.me/905519874007" target="_blank" rel="noopener noreferrer" className="btn btn-white btn-lg hover:scale-105 transition-transform duration-300 inline-block px-8">
                Bizimle İletişime Geçin
              </a>
            </div>
          </RevealAnimation>
        </div>

      </div>
    </main>
  );
};

export default ReferanslarimizPage;
