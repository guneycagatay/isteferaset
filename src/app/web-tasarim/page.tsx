import WebDesignForm from '@/components/forms/WebDesignForm';
import RevealAnimation from '@/components/animation/RevealAnimation';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
    ...defaultMetadata,
    title: 'Web Tasarım Hizmetleri | Modern & Profesyonel Web Sitesi | TanıtımX',
    description: 'Kurumsal web tasarım, e-ticaret ve landing page çözümleri. Mobil uyumlu, hızlı ve SEO dostu web siteleri ile dijital varlığınızı güçlendirin.',
};

const WebTasarimPage = () => {
    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[150px] pb-[100px]">
            <div className="main-container">

                {/* Header Section */}
                <RevealAnimation delay={0.1} direction="up" offset={30}>
                    <div className="text-center mb-16 max-w-4xl mx-auto">
                        <span className="badge badge-cyan mb-6 inline-block">Web Tasarım</span>
                        <h1 className="text-heading-2 md:text-heading-1 font-semibold dark:text-white mb-6">
                            7/24 Açık Dijital Şubenizle Sınırları Kaldırın
                        </h1>
                        <p className="text-lg md:text-xl leading-relaxed text-secondary/70 dark:text-white/70">
                            Her işletmenin istediği özellikteki web sitesi farklılık göstermektedir. Özel tasarım, güçlü altyapı ve kullanıcı dostu arayüzlerle dijitaldeki yüzünüzü inşa ediyoruz.
                        </p>
                    </div>
                </RevealAnimation>

                {/* Main Hero & Content Grid (Like Felsefemiz) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
                    {/* Left Big Picture Card */}
                    <div className="md:col-span-8 flex flex-col h-full">
                        <RevealAnimation delay={0.2} direction="up" offset={30} className="h-full">
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] group overflow-hidden relative">

                                {/* Image Area */}
                                <div className="w-full aspect-video bg-black/5 dark:bg-white/5 rounded-[24px] mb-8 relative overflow-hidden group-hover:shadow-xl transition-all duration-500">
                                    <Image
                                        src="/images/web-design-hero.jpg"
                                        alt="Web Tasarım Büyük Görsel"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 66vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>

                                <h3 className="text-heading-4 mb-4 dark:text-white">Gerçek Büyüme Sistemleri</h3>
                                <p className="text-lg leading-relaxed text-secondary/80 dark:text-white/80">
                                    Küçük işletmelerden dev kurumsal markalara kadar, web sitenizin hedeflediği dönüşümü sağlayabilmesi hayati önem taşır. Yalnızca göze hoş gelen değil, aynı zamanda arama motorlarında güçlü performans gösteren platformlar tasarlıyoruz. Açılış hızı, mobil uyumluluk ve benzersiz bir arayüz, her projemizin temel yapıtaşlarıdır.
                                </p>
                            </div>
                        </RevealAnimation>
                    </div>

                    {/* Right Info Cards */}
                    <div className="md:col-span-4 flex flex-col gap-8 h-full">
                        <RevealAnimation delay={0.3} direction="up" offset={30} className="flex-1">
                            <div className="bg-gradient-to-br from-secondary/90 to-secondary/70 dark:from-background-8/90 dark:to-background-8/70 backdrop-blur-2xl border border-white/10 dark:border-white/5 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.1),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.2)]">
                                <h3 className="text-heading-5 mb-4 text-white">Kurumsal Siteler</h3>
                                <p className="text-white/80 leading-relaxed text-base">
                                    Hizmetlerini doğru tanıtmak isteyen ve hızlı iletişim almak isteyen işletmeler için idealdir. Daha az özellik ve saf bilgi akışı bu yapının odak noktasıdır. Kurumsal estetiği en üst düzeye çıkarır.
                                </p>
                            </div>
                        </RevealAnimation>

                        <RevealAnimation delay={0.4} direction="up" offset={30} className="flex-1">
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)]">
                                <h3 className="text-heading-5 mb-4 dark:text-white">E-Ticaret Dönüşümü</h3>
                                <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-base">
                                    Günün her saati satış potansiyelinizi açık tutun. Hızlı ödeme altyapıları, entegrasyonlar ve detaylı sepet sistemleriyle büyük pazaryerleriyle yarışır hale gelin.
                                </p>
                            </div>
                        </RevealAnimation>
                    </div>
                </div>

                {/* Types of Websites Area - Image Heavy Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    {/* Kurumsal */}
                    <RevealAnimation delay={0.2} direction="up" offset={30} className="h-full">
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] flex flex-col group relative">
                            <div className="w-full aspect-[4/3] bg-black/5 dark:bg-white/5 rounded-[20px] mb-8 relative overflow-hidden shadow-sm transition-all duration-500">
                                <Image
                                    src="/images/web-design-corporate.jpg"
                                    alt="Kurumsal Site"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <h3 className="text-heading-5 mb-4 dark:text-white">Kurumsal Siteler</h3>
                            <p className="text-secondary/70 dark:text-white/70 leading-relaxed flex-1">
                                İşletmenizi, hizmetlerinizi tanıtmak isteyen ve online ödeme almayacak kişiler için uygundur. Daha az fonksiyon olması, sürecin çok hızlı ilerlemesini sağlar.
                            </p>
                        </div>
                    </RevealAnimation>

                    {/* Bireysel */}
                    <RevealAnimation delay={0.3} direction="up" offset={30} className="h-full">
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] flex flex-col group relative">
                            <div className="w-full aspect-[4/3] bg-black/5 dark:bg-white/5 rounded-[20px] mb-8 relative overflow-hidden shadow-sm transition-all duration-500">
                                <Image
                                    src="/images/web-design-personal.jpg"
                                    alt="Kişisel Web Siteleri"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <h3 className="text-heading-5 mb-4 dark:text-white">Kişisel Web Siteleri</h3>
                            <p className="text-secondary/70 dark:text-white/70 leading-relaxed flex-1">
                                Özellikle doktor, avukat, akademisyen ve kişisel markalar için. Yaptığınız çalışmaları modern bir portfolyo ile sergileyin.
                            </p>
                        </div>
                    </RevealAnimation>

                    {/* E-Ticaret */}
                    <RevealAnimation delay={0.4} direction="up" offset={30} className="h-full">
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] flex flex-col group relative">
                            <div className="w-full aspect-[4/3] bg-black/5 dark:bg-white/5 rounded-[20px] mb-8 relative overflow-hidden shadow-sm transition-all duration-500">
                                <Image
                                    src="/images/web-design-ecommerce.jpg"
                                    alt="E-Ticaret Sitesi"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <h3 className="text-heading-5 mb-4 dark:text-white">E-Ticaret Kurulumu</h3>
                            <p className="text-secondary/70 dark:text-white/70 leading-relaxed flex-1">
                                Dikkati çeken, ürün düzeninin ve gelişmiş satış entegrasyonlarının yapıldığı modern bir dijital mağaza vitrini.
                            </p>
                        </div>
                    </RevealAnimation>
                </div>

                {/* Checklist Requirements (Wide Box Layout) */}
                <RevealAnimation delay={0.2} direction="up" offset={30}>
                    <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-14 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
                        <div className="text-center mb-12">
                            <h2 className="text-heading-3 font-semibold dark:text-white mb-4">İyi Bir Web Sitesinde Olması Gerekenler</h2>
                            <p className="text-secondary/60 dark:text-white/60">Kurumsal, e-ticaret ya da bireysel... Her modern web projesindeki vazgeçilmez kalite standartlarımız.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                            {/* Option 1 */}
                            <div className="flex gap-5 group">
                                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center text-cyan-500 transition-transform duration-300 group-hover:scale-110 group-hover:bg-cyan-500/20">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <div>
                                    <h4 className="text-heading-6 mb-2 dark:text-white font-semibold">Kesintisiz 7/24 Erişilebilirlik</h4>
                                    <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-[15px]">Web sitelerinizi 7x24 açık olan şubeleriniz olarak görüyoruz. Ne reklam verirken ne de organik trafikte sitenizin kapanmasına izin vermeyiz. Her daim satış yapın.</p>
                                </div>
                            </div>

                            {/* Option 2 */}
                            <div className="flex gap-5 group">
                                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center text-cyan-500 transition-transform duration-300 group-hover:scale-110 group-hover:bg-cyan-500/20">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <div>
                                    <h4 className="text-heading-6 mb-2 dark:text-white font-semibold">Daima Bir Telefon Uzağınızdayız</h4>
                                    <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-[15px]">Aklınıza takılan sorular, revizyon ihtiyaçları veya aklınıza gelen yeni vizyonlar için sürekli yanınızdayız. Canlı destek altyapısı kadar yakınız.</p>
                                </div>
                            </div>

                            {/* Option 3 */}
                            <div className="flex gap-5 group">
                                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center text-cyan-500 transition-transform duration-300 group-hover:scale-110 group-hover:bg-cyan-500/20">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <div>
                                    <h4 className="text-heading-6 mb-2 dark:text-white font-semibold">Potansiyel Müşteri ve Satış Odaklı</h4>
                                    <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-[15px]">Sadece ziyaretçi değil, size dönüşüm getirecek sistemler kuruyoruz. Hem Google reklam stratejileri, hem de akıllıca tasarlanmış dönüşüm hunileri.</p>
                                </div>
                            </div>

                            {/* Option 4 */}
                            <div className="flex gap-5 group">
                                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center text-cyan-500 transition-transform duration-300 group-hover:scale-110 group-hover:bg-cyan-500/20">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <div>
                                    <h4 className="text-heading-6 mb-2 dark:text-white font-semibold">Hızlı Whatsapp Entegrasyonu</h4>
                                    <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-[15px]">Ziyaretçilerinizin doğrudan aklındaki soruları sorabileceği sıcak iletişim noktalarını, sitenizin en stratejik köşelerine zarifçe konumluyoruz.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </RevealAnimation>



                {/* Multistep Proposal Form */}
                <WebDesignForm />

            </div>
        </main>
    );
};

export default WebTasarimPage;
