import RevealAnimation from '@/components/animation/RevealAnimation';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Felsefemiz | Çalışma Prensiplerimiz | TanıtımX',
  description: 'TanıtımX\'in çalışma felsefesi, değerleri ve müşteri odaklı yaklaşımını keşfedin. Dijital dünyada nasıl fark yarattığımızı öğrenin.',
};

const FelsefemizPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[150px] pb-[100px]">
      <div className="main-container">

        {/* Asymmetric Intro Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Left Column (Full Height) */}
          <RevealAnimation delay={0.2} direction="up" offset={30}>
            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-10 md:p-14 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] flex flex-col justify-center">
              <span className="badge badge-cyan mb-8 self-start">Çalışma Felsefemiz</span>
              <h1 className="text-heading-3 md:text-heading-2 font-semibold dark:text-white mb-6">
                Büyüme Odaklı, <br /> <span className="text-secondary/60 dark:text-white/60 text-heading-4 md:text-heading-3 font-normal mt-2 block">Şeffaf ve Gerçekçi Başarı...</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-secondary/90 dark:text-white/90">
                2022 yılında başladığımız TanıtımX yolculuğunda kendimize çok net bir çalışma felsefesi belirledik.
                <br /><br />
                Bugüne kadar attığımız her adımı ve birlikte çalıştığımız her projeyi şu temel sorular üzerinden değerlendirdik.
              </p>
            </div>
          </RevealAnimation>

          {/* Right Column (Stacked) */}
          <div className="flex flex-col gap-8 h-full">
            {/* Right Top Box */}
            <RevealAnimation delay={0.3} direction="up" offset={30}>
              <div className="bg-gradient-to-br from-secondary/90 to-secondary/70 dark:from-background-8/90 dark:to-background-8/70 backdrop-blur-2xl border border-white/10 dark:border-white/5 h-full rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.1),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.2)] flex flex-col justify-center">
                <h2 className="text-heading-5 mb-4 text-white">Bu Çalışma İşletmeye Gerçek Bir Değer Katıyor Mu?</h2>
                <p className="text-base md:text-lg leading-relaxed text-white/90">
                  TanıtımX için en önemli soru budur. Bir projeye başlamadan önce kendimize her zaman şunu sorarız: “Bu çalışma işletmeye gerçekten değer katacak mı?”
                  <br /><br />
                  Eğer cevap “evet” değilse, o projeyi yapmanın bizim için bir anlamı yoktur.
                </p>
              </div>
            </RevealAnimation>

            {/* Right Bottom Box */}
            <RevealAnimation delay={0.4} direction="up" offset={30}>
              <div className="bg-gradient-to-br from-white/60 to-white/20 dark:from-background-6/60 dark:to-background-6/20 backdrop-blur-2xl border border-white/40 dark:border-white/10 h-full rounded-[24px] p-8 md:p-10 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)] shadow-lg hover:shadow-2xl transition-transform hover:-translate-y-1 flex flex-col justify-center">
                <p className="text-base md:text-lg leading-relaxed text-secondary/70 dark:text-white/70">
                  Yeni işletmelerle tanışmak ve farklı sektörlerde projeler üretmek her zaman heyecan vericidir. Ancak biz uzun vadeli ve sürdürülebilir iş birliklerinin gücüne inanıyoruz.
                  <br /><br />
                  Bu nedenle TanıtımX projeleri çoğu zaman <strong className="text-secondary dark:text-white">tek seferlik çalışmalar değil, uzun soluklu büyüme süreçleri olur.</strong>
                </p>
              </div>
            </RevealAnimation>
          </div>
        </div>

        {/* Four Box Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Box 1 */}
          <RevealAnimation delay={0.3} direction="up" offset={30}>
            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] group">
              <div className="mb-6 h-14 w-14 rounded-full bg-gradient-to-br from-secondary/10 to-transparent dark:from-white/10 flex items-center justify-center text-xl font-bold text-secondary dark:text-white backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-500">1</div>
              <h3 className="text-heading-5 mb-4 dark:text-white">İşletmeye Vakit Kazandırıyor Mu?</h3>
              <p className="text-secondary/70 dark:text-white/70 leading-relaxed">
                Zaman herkes için sınırlı ve değerli bir kaynaktır. Sunduğumuz bazı hizmetler doğrudan işletmeye katma değer üretirken, bazı çözümlerimiz ise işletmelere ciddi anlamda zaman kazandırmak üzerine kuruludur.
                <br /><br />
                Örneğin; <strong>veri toplama programlarımız, hazır sosyal medya içerik paketlerimiz ve dijital otomasyon çözümlerimiz</strong> işletmelerin günlerini alacak işleri çok daha kısa sürede tamamlamalarına yardımcı olur.<br /><br />
                <span className="italic text-secondary/80 dark:text-accent font-medium">Bizim için iyi bir sistem yalnızca sonuç üretmez, aynı zamanda işletmenin işini kolaylaştırır.</span>
              </p>
            </div>
          </RevealAnimation>

          {/* Box 2 */}
          <RevealAnimation delay={0.4} direction="up" offset={30}>
            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] group">
              <div className="mb-6 h-14 w-14 rounded-full bg-gradient-to-br from-secondary/10 to-transparent dark:from-white/10 flex items-center justify-center text-xl font-bold text-secondary dark:text-white backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-500">2</div>
              <h3 className="text-heading-5 mb-4 dark:text-white">Verdiğimiz Sözü Zamanında Tutabilecek Miyiz?</h3>
              <p className="text-secondary/70 dark:text-white/70 leading-relaxed">
                Bir projede güvenin en önemli parçalarından biri zamandır. Bu nedenle TanıtımX olarak projelere başlamadan önce kapsamı net biçimde belirler ve verdiğimiz teslim süresine sadık kalmaya özen gösteririz.
                <br /><br />
                Çünkü biliyoruz ki; <strong>zamanında teslim edilen bir proje hem iş sürecinin aksamasını önler hem de karşılıklı güveni güçlendirir.</strong>
              </p>
            </div>
          </RevealAnimation>

          {/* Box 3 */}
          <RevealAnimation delay={0.5} direction="up" offset={30}>
            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] group">
              <div className="mb-6 h-14 w-14 rounded-full bg-gradient-to-br from-secondary/10 to-transparent dark:from-white/10 flex items-center justify-center text-xl font-bold text-secondary dark:text-white backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-500">3</div>
              <h3 className="text-heading-5 mb-4 dark:text-white">Sektörü Araştırarak Katma Değer Üretebilecek Miyiz?</h3>
              <p className="text-secondary/70 dark:text-white/70 leading-relaxed">
                Her sektörün dinamikleri farklıdır. O yüzden birlikte çalıştığımız işletmelerin sektörünü detaylı biçimde analiz eder, rakipleri inceler ve dijital dünyada nasıl daha güçlü bir konum elde edebileceklerini araştırırız.
                <br /><br />
                Çünkü iyi bir proje yalnızca teknik bilgiyle değil, aynı zamanda <strong>sektörü doğru anlamakla ortaya çıkar.</strong> Eğer bir projede yeterli araştırma yapamayacağımızı düşünüyorsak, o projeye gerçek anlamda değer katamayacağımızı da biliyoruz.
              </p>
            </div>
          </RevealAnimation>

          {/* Box 4 */}
          <RevealAnimation delay={0.6} direction="up" offset={30}>
            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] group flex flex-col justify-center">
              <h3 className="text-heading-5 mb-4 dark:text-white text-center">Küçük İşletmeleri Seviyoruz</h3>
              <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-center mb-6">
                Bunun en önemli nedeni KOBİ’lerin hızlı karar alabilmesi ve yeniliklere daha açık olmasıdır. Türkiye’de milyonlarca KOBİ bulunmaktadır ve biz bu işletmelerin dijital dünyada daha güçlü bir şekilde var olmasına katkı sağlamayı hedefliyoruz.
              </p>
              <span className="text-sm text-secondary/50 dark:text-white/50 text-center block w-full mt-auto">Kaynak: TOBB KOBİ Araştırma Raporu</span>
            </div>
          </RevealAnimation>
        </div>

        {/* Founder Note Section */}
        <div className="mt-24 mb-12">
          <RevealAnimation delay={0.3} direction="up" offset={30}>
            <div className="bg-gradient-to-br from-secondary/5 to-transparent dark:from-white/5 backdrop-blur-xl border border-secondary/10 dark:border-white/10 w-full max-w-4xl mx-auto rounded-[32px] p-10 md:p-14 shadow-inner">
              <h2 className="text-heading-4 mb-2 dark:text-white">Kurucu</h2>
              <h3 className="text-heading-3 font-semibold dark:text-white mb-8 text-secondary dark:text-accent">Çağatay Güney</h3>

              <div className="space-y-6 text-lg text-secondary/80 dark:text-white/80 leading-relaxed font-normal">
                <p>
                  Çağatay Güney dijital pazarlama kariyerine 2015 yılında tam zamanlı olarak bir yurtdışı eğitim danışmanlığı firmasında SEO uzmanı olarak başladı. Ancak dijital pazarlama dünyası yalnızca arama motoru optimizasyonundan ibaret değildi.
                </p>
                <p>
                  Bu süreçte; fuar yönetimi, web tasarım, reklam satın alma, geleneksel pazarlama ve dijital kampanya yönetimi gibi birçok farklı alanda deneyim kazandı. Elde ettiği bu birikimi 2022 yılında kurduğu TanıtımX çatısı altında bir araya getirerek işletmelere daha verimli ve sürdürülebilir dijital çözümler sunmaya başladı.
                </p>
                <p className="text-xl font-medium text-secondary dark:text-white py-4 border-y border-secondary/10 dark:border-white/10 my-8">
                  Bugün TanıtımX’in temel amacı; işletmelere sadece hizmet sunmak değil, işletmeler için çalışan dijital sistemler kurmaktır.
                </p>
                <p>
                  TanıtımX ve diğer projelerimi hayata geçirirken temel amacım iki basit ama güçlü düşünce üzerine kuruldu: <strong className="text-secondary dark:text-white">katma değer yaratmak ve zamanın kıymetini bilmek.</strong>
                </p>
                <p>
                  Uzun yıllar boyunca bir ajansın kurucusu olarak değil, ajanslarla çalışan, hizmet satın alan ve süreçleri organize eden tarafta yer aldım. Bu deneyim bana işletmelerin aslında neye ihtiyaç duyduğunu çok net gösterdi. Bu nedenle TanıtımX’i kurarken hedefim yalnızca hizmet sunan bir yapı oluşturmak değil; işletmelere gerçekten fayda sağlayan, süreçlerini kolaylaştıran ve onlara zaman kazandıran çözümler üretmek oldu.
                </p>
                <p>
                  Bugün TanıtımX’in sunduğu tüm hizmetler ve çalışma yaklaşımı hâlâ bu iki temel düşünce üzerine kuruludur.
                </p>

                <div className="pt-8 text-right italic font-medium">
                  <p>Saygılarımla,</p>
                  <p className="text-xl mt-2 not-italic text-secondary dark:text-white">Çağatay Güney</p>
                </div>
              </div>
            </div>
          </RevealAnimation>
        </div>

      </div>
    </main>
  );
};

export default FelsefemizPage;
