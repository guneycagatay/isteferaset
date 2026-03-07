import RevealAnimation from '@/components/animation/RevealAnimation';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
    ...defaultMetadata,
    title: 'Hakkımızda | TanıtımX Dijital Pazarlama Ajansı',
    description: 'TanıtımX olarak kim olduğumuzu, vizyonumuzu ve dijital pazarlama alanındaki uzmanlığımızı keşfedin. Müşteri odaklı yaklaşımımızla fark yaratıyoruz.',
};

const HakkimizdaPage = () => {
    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[150px] pb-[100px]">
            <div className="main-container">

                {/* Asymmetric Intro Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {/* Left Column (Full Height) */}
                    <RevealAnimation delay={0.2} direction="up" offset={30}>
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-10 md:p-14 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] flex flex-col justify-center">
                            <span className="badge badge-cyan mb-8 self-start">Hakkımızda</span>
                            <h1 className="text-heading-3 md:text-heading-2 font-semibold dark:text-white mb-6">
                                Biz Kimiz, Neler Yaptık ve <span className="text-secondary/60 dark:text-white/60 text-heading-4 md:text-heading-3 font-normal mt-2 block">Neden Biz?</span>
                            </h1>
                            <p className="text-heading-5 md:text-heading-4 leading-relaxed text-secondary/90 dark:text-white/90">
                                İnternet artık sadece bir iletişim aracı değil, işletmeler için <strong>en güçlü büyüme alanlarından biri</strong>.
                                <br /><br />
                                Bugün Türkiye nüfusunun büyük bir kısmı internet üzerinden araştırma yapıyor, ürün ve hizmet arıyor ve satın alma kararlarını dijital dünyada veriyor.
                                <br /><br />
                                TanıtımX olarak bu dönüşümün ne kadar büyük bir fırsat olduğunu biliyoruz.
                            </p>
                        </div>
                    </RevealAnimation>

                    {/* Right Column (Stacked) */}
                    <div className="flex flex-col gap-8 h-full">
                        {/* Right Top Box */}
                        <RevealAnimation delay={0.3} direction="up" offset={30}>
                            <div className="bg-gradient-to-br from-secondary/90 to-secondary/70 dark:from-background-8/90 dark:to-background-8/70 backdrop-blur-2xl border border-white/10 dark:border-white/5 h-full rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.1),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.2)] flex flex-col justify-center">
                                <p className="text-lg md:text-xl leading-relaxed text-white/90">
                                    Bu yüzden TanıtımX’i yalnızca bir web tasarım veya reklam ajansı olarak değil, işletmelerin dijital dünyada daha fazla müşteriye ulaşmasını sağlayan bir <strong>büyüme sistemi</strong> olarak kurduk.
                                </p>
                            </div>
                        </RevealAnimation>

                        {/* Right Bottom Box (Amacımız Ne?) */}
                        <RevealAnimation delay={0.4} direction="up" offset={30}>
                            <div className="bg-gradient-to-br from-white/60 to-white/20 dark:from-background-6/60 dark:to-background-6/20 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] flex flex-col justify-center">
                                <h2 className="text-heading-5 mb-4 dark:text-white">Amacımız Ne?</h2>
                                <p className="text-base md:text-lg leading-relaxed text-secondary/70 dark:text-white/70">
                                    Amacımız işletmelere sadece dijital varlık kazandırmak değil, <strong className="text-secondary dark:text-white">müşteri getiren ve işletmenin büyümesine katkı sağlayan</strong> dijital sistemler kurmaktır.
                                    <br /><br />
                                    Bugüne kadar birçok işletmenin dijital süreçlerini daha verimli hale getirdik. <span className="italic text-secondary/80 dark:text-accent font-medium">Bu yolculukta en büyük gücümüz: ürettiğimiz gerçek sonuçlar ve güven ilişkisidir.</span>
                                </p>
                            </div>
                        </RevealAnimation>
                    </div>
                </div>
            </div>

            {/* Approach Section */}
            <div className="mt-24 mb-12 text-center">
                <RevealAnimation delay={0.2}>
                    <div>
                        <h2 className="text-heading-3 font-semibold dark:text-white mb-4">TanıtımX Yaklaşımı</h2>
                        <p className="text-secondary/60 dark:text-white/60 max-w-2xl mx-auto">Başarılı bir dijital stratejinin arkasındaki temel prensiplerimiz.</p>
                    </div>
                </RevealAnimation>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <RevealAnimation delay={0.3} direction="up" offset={30}>
                    <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] group">
                        <div className="mb-6 h-14 w-14 rounded-full bg-gradient-to-br from-secondary/10 to-transparent dark:from-white/10 flex items-center justify-center text-xl font-bold text-secondary dark:text-white backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-500">1</div>
                        <h3 className="text-heading-5 mb-4 dark:text-white">Zamanın Değerini Biliyoruz</h3>
                        <p className="text-secondary/70 dark:text-white/70 leading-relaxed">
                            Zaman hem işletmeler hem de projeler için en önemli kaynaklardan biridir. Bu yüzden projelerimizi planlı, disiplinli ve söz verdiğimiz zaman dilimi içerisinde teslim etmeye özen gösteriyoruz. Çünkü biliyoruz ki başarılı bir iş birliği güvenle başlar.
                        </p>
                    </div>
                </RevealAnimation>

                <RevealAnimation delay={0.4} direction="up" offset={30}>
                    <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] group">
                        <div className="mb-6 h-14 w-14 rounded-full bg-gradient-to-br from-secondary/10 to-transparent dark:from-white/10 flex items-center justify-center text-xl font-bold text-secondary dark:text-white backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-500">2</div>
                        <h3 className="text-heading-5 mb-4 dark:text-white">Şeffaf ve Sürekli İletişim</h3>
                        <p className="text-secondary/70 dark:text-white/70 leading-relaxed">
                            İletişim sadece proje başlangıcında değil, tüm süreç boyunca devam eder. Yaptığımız çalışmaları ve proje ilerleyişini düzenli olarak paylaşır, tüm süreci şeffaf bir şekilde yönetiriz. İş ortaklarımız ne yaptığımızı her zaman bilir.
                        </p>
                    </div>
                </RevealAnimation>

                <RevealAnimation delay={0.5} direction="up" offset={30}>
                    <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] group">
                        <div className="mb-6 h-14 w-14 rounded-full bg-gradient-to-br from-secondary/10 to-transparent dark:from-white/10 flex items-center justify-center text-xl font-bold text-secondary dark:text-white backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-500">3</div>
                        <h3 className="text-heading-5 mb-4 dark:text-white">Bütüncül Yaklaşım</h3>
                        <p className="text-secondary/70 dark:text-white/70 leading-relaxed mb-4">
                            Başarılı bir dijital süreç parçaların birlikte çalışmasıyla oluşur:
                        </p>
                        <ul className="list-disc pl-5 text-secondary/70 dark:text-white/70 space-y-2 mb-4">
                            <li>Doğru kurgulanmış web sitesi</li>
                            <li>Hedeflenmiş reklam stratejileri</li>
                            <li>Kullanıcı deneyimi</li>
                            <li>Dönüşüm odaklı içerikler</li>
                        </ul>
                        <p className="text-secondary/70 dark:text-white/70 leading-relaxed">
                            Bu süreci bir bütün olarak ele alıyor ve sonuç odaklı sistemler kuruyoruz.
                        </p>
                    </div>
                </RevealAnimation>
            </div>

        </main>
    );
};

export default HakkimizdaPage;
