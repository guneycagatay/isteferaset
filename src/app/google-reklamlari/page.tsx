import RevealAnimation from '@/components/animation/RevealAnimation';
import GoogleAdsForm from '@/components/forms/GoogleAdsForm';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
    ...defaultMetadata,
    title: 'Google Ads Reklamları | Google Reklam Yönetimi | TanıtımX',
    description: 'Google Ads ile hedef kitlenize ulaşın. Profesyonel Google reklam yönetimi, anahtar kelime optimizasyonu ve dönüşüm odaklı kampanya stratejileri ile ROI\'nizi artırın.',
};

const GoogleReklamlariPage = () => {
    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[150px] pb-[100px]">
            <div className="main-container">

                {/* Header Section */}
                <RevealAnimation delay={0.1} direction="up" offset={30}>
                    <div className="text-center mb-16 max-w-4xl mx-auto">
                        <span className="badge badge-cyan mb-6 inline-block">Google Ads</span>
                        <h1 className="text-heading-2 md:text-heading-1 font-semibold dark:text-white mb-6">
                            Tıklama Başı Maliyetlerle Google'da İlk Sırada Olun
                        </h1>
                        <p className="text-lg md:text-xl leading-relaxed text-secondary/70 dark:text-white/70">
                            Hedef kitle analizi, doğru anahtar kelimeler ve optimize edilmiş bütçelerle doğrudan satış ve müşteriye ulaşın.
                        </p>
                    </div>
                </RevealAnimation>

                {/* Main Hero & Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
                    {/* Left Big Picture Card */}
                    <div className="md:col-span-8 flex flex-col h-full">
                        <RevealAnimation delay={0.2} direction="up" offset={30} className="h-full">
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] group overflow-hidden relative">

                                <div className="w-full aspect-video rounded-[24px] mb-8 overflow-hidden relative border border-white/50 dark:border-white/10">
                                    <Image
                                        src="/images/google-reklamlari/hero.jpg"
                                        alt="Google Ads reklam yönetimi görseli"
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 100vw, 66vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent pointer-events-none" />
                                </div>

                                <h3 className="text-heading-4 mb-4 dark:text-white">Neden Google Reklamları?</h3>
                                <p className="text-lg leading-relaxed text-secondary/80 dark:text-white/80">
                                    Google reklamları, web sitelerinin arama motorlarında daha fazla kişiye erişim sağlamasına imkan tanır. Sürekli veya dönemsel olarak alınabilen bu hizmetler, e-ticaret sitelerinden kurumsal markalara kadar her yapının en hızlı ölçeklenme yöntemlerinden biridir. Tıklama aldıkça ödeme yaparsınız; yani reklamınız boşa değil, sadece ilgilenen kişilere harcanır.
                                </p>
                            </div>
                        </RevealAnimation>
                    </div>

                    {/* Right Info Cards */}
                    <div className="md:col-span-4 flex flex-col gap-8 h-full">
                        <RevealAnimation delay={0.3} direction="up" offset={30} className="flex-1">
                            <div className="bg-gradient-to-br from-secondary/90 to-secondary/70 dark:from-background-8/90 dark:to-background-8/70 backdrop-blur-2xl border border-white/10 dark:border-white/5 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.1),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.2)]">
                                <h3 className="text-heading-5 mb-4 text-white">Karşılarına Çıkın</h3>
                                <p className="text-white/80 leading-relaxed text-base">
                                    Reklam bütçesi, yayın saat ve günleri, yayınlanacak şehir ve yaş aralığı... Tüm kontrol panelini doğrudan hedef müşterinize ulaşacak şekilde tasarlarız.
                                </p>
                            </div>
                        </RevealAnimation>

                        <RevealAnimation delay={0.4} direction="up" offset={30} className="flex-1">
                            <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/10 dark:from-cyan-500/20 dark:to-blue-500/10 backdrop-blur-2xl border border-cyan-500/30 dark:border-cyan-500/20 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(6,182,212,0.1),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(6,182,212,0.1),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(6,182,212,0.2)] flex flex-col justify-center">
                                <span className="text-4xl mb-3">🤝</span>
                                <h3 className="text-heading-5 mb-3 dark:text-white">Resmi İş Ortağı</h3>
                                <p className="text-cyan-900/80 dark:text-cyan-100/80 leading-relaxed text-base">
                                    TanıtımX, Google'ın resmi iş ortağıdır. Birlikte çalıştığımız hesaplarda ekstra bütçe destekleri ve doğrudan Google stratejistleriyle iletişim fırsatı doğar.
                                </p>
                            </div>
                        </RevealAnimation>
                    </div>
                </div>

                {/* Service Types Area */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {/* Arama Ağı */}
                    <RevealAnimation delay={0.2} direction="up" offset={30} className="h-full">
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] flex flex-col group relative">
                            <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center text-2xl mb-6 shadow-sm border border-cyan-500/20 group-hover:scale-110 transition-transform">
                                🎯
                            </div>
                            <h3 className="text-heading-5 mb-4 dark:text-white">Arama Ağı (İlk Sıra)</h3>
                            <p className="text-secondary/70 dark:text-white/70 leading-relaxed flex-1">
                                Metin reklamları en sık tercih edilen modeldir. İhtiyaç duyan kişinin araması anında ilk sırada çıkarak hızlıca dönüşüm almanızı sağlar. Bütçe ve gün/bölge optimizasyonu esnektir.
                            </p>
                        </div>
                    </RevealAnimation>

                    {/* Görsel */}
                    <RevealAnimation delay={0.3} direction="up" offset={30} className="h-full">
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] flex flex-col group relative">
                            <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center text-2xl mb-6 shadow-sm border border-cyan-500/20 group-hover:scale-110 transition-transform">
                                🖼️
                            </div>
                            <h3 className="text-heading-5 mb-4 dark:text-white">Görüntülü Reklam Ağı</h3>
                            <p className="text-secondary/70 dark:text-white/70 leading-relaxed flex-1">
                                Sadece aramalarda değil, müşterilerinizin gezdiği blog ve web sitelerinde görsel banner ile karşısına çıkın. Günlük düşük bütçelerle çok etkili bir yeniden pazarlama ve markalaşma fırsatı yaratır.
                            </p>
                        </div>
                    </RevealAnimation>

                    {/* Gmail */}
                    <RevealAnimation delay={0.4} direction="up" offset={30} className="h-full">
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] flex flex-col group relative">
                            <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center text-2xl mb-6 shadow-sm border border-cyan-500/20 group-hover:scale-110 transition-transform">
                                📧
                            </div>
                            <h3 className="text-heading-5 mb-4 dark:text-white">Gmail Sponsorlu Postlar</h3>
                            <p className="text-secondary/70 dark:text-white/70 leading-relaxed flex-1">
                                Müşterilerin e-postalarının en ustunda promosyonel eklentilerle çıkın. İndirim ve kampanyalar için en hızlı dönüş sağlayan, maliyeti inanılmaz derecede ucuz ve dikkat çeken organik bir yöntemdir.
                            </p>
                        </div>
                    </RevealAnimation>
                </div>

                {/* Multistep Form specifically for Ads! */}
                <GoogleAdsForm />

            </div>
        </main>
    );
};

export default GoogleReklamlariPage;
