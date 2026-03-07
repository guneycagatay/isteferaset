'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const SeoTrafikDegeriHesaplamaPage = () => {
    const [aylikAramaHacmi, setAylikAramaHacmi] = useState<number | ''>('');
    const [tibUcreti, setTibUcreti] = useState<number | ''>(''); // Tıklama Başına Maliyet (CPC)
    const [tahminiTblOrani, setTahminiTblOrani] = useState<number | ''>(''); // Tıklanma Oranı (CTR)
    const [tahminiOrganikTrafik, setTahminiOrganikTrafik] = useState<number>(0);
    const [trafikDegeri, setTrafikDegeri] = useState<number>(0);
    const [hesaplandi, setHesaplandi] = useState<boolean>(false);

    const hesapla = () => {
        if (aylikAramaHacmi && tibUcreti && tahminiTblOrani) {
            // Tahmini Organik Trafik = Arama Hacmi * (CTR / 100)
            const trafik = Number(aylikAramaHacmi) * (Number(tahminiTblOrani) / 100);

            // Trafik Değeri = Organik Trafik * CPC
            const deger = trafik * Number(tibUcreti);

            setTahminiOrganikTrafik(Math.round(trafik));
            setTrafikDegeri(deger);
            setHesaplandi(true);
        }
    };

    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[160px] pb-[100px]">
            <div className="main-container">

                {/* Header Section (Glassmorphism) */}
                <section className="mb-12 max-w-4xl mx-auto">
                    <RevealAnimation direction="up" delay={0.1}>
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-12 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
                            <span className="badge badge-cyan mb-4 inline-block uppercase tracking-[0.2em] text-[10px] font-bold">SEO Araçları</span>
                            <h1 className="text-heading-3 md:text-heading-2 font-bold dark:text-white mb-4">
                                SEO Trafik Değeri Hesaplama
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                Sitenizin organik trafiğinin parasal değerini (Traffic Value), eşdeğer Google Ads (CPC) maliyetleri üzerinden hesaplayın ve SEO yatırımınızın ROI'sini ölçün.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Calculator Area (Glassmorphism Form) */}
                    <div className="lg:col-span-7">
                        <RevealAnimation direction="up" delay={0.2}>
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
                                <h3 className="text-2xl font-bold dark:text-white mb-6">Hesaplama Ekranı</h3>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Kelimenin Aylık Arama Hacmi</label>
                                        <input
                                            type="number"
                                            value={aylikAramaHacmi || ''}
                                            onChange={(e) => setAylikAramaHacmi(Number(e.target.value))}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30 dark:placeholder:text-white/20"
                                            placeholder="Örn: 25000"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Tıklama Başına Maliyet (CPC) (₺)</label>
                                            <input
                                                type="number"
                                                value={tibUcreti || ''}
                                                onChange={(e) => setTibUcreti(Number(e.target.value))}
                                                className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30 dark:placeholder:text-white/20"
                                                placeholder="Örn: 5.50"
                                                step="0.01"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Hedeflenen CTR Oranı (%)</label>
                                            <input
                                                type="number"
                                                value={tahminiTblOrani || ''}
                                                onChange={(e) => setTahminiTblOrani(Number(e.target.value))}
                                                className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30 dark:placeholder:text-white/20"
                                                placeholder="Örn: 15 (Örn: 1. Sıra için %30)"
                                            />
                                        </div>
                                    </div>
                                    <button
                                        onClick={hesapla}
                                        className="btn btn-primary w-full py-4 text-lg"
                                    >
                                        Hesapla
                                    </button>
                                </div>

                                {/* Placeholder Result Box */}
                                {hesaplandi && (
                                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="p-6 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-2xl text-center border border-cyan-500/20 flex flex-col justify-center">
                                            <span className="block text-sm text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-2 font-bold">Aylık Tahmini Organik Trafik</span>
                                            <span className="text-3xl font-bold text-cyan-500">
                                                {tahminiOrganikTrafik.toLocaleString('tr-TR')}
                                            </span>
                                            <span className="text-xs mt-1 opacity-70">Ziyaretçi</span>
                                        </div>
                                        <div className="p-6 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-2xl text-center border border-cyan-500/20 flex flex-col justify-center">
                                            <span className="block text-sm text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-2 font-bold">Aylık SEO Trafik Değeri</span>
                                            <span className="text-3xl font-bold text-cyan-500">
                                                {trafikDegeri.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ₺
                                            </span>
                                            <span className="text-xs mt-1 opacity-70">(Eşdeğer Google Ads Maliyeti)</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </RevealAnimation>
                    </div>

                    {/* SEO / Content Area Right Side */}
                    <div className="lg:col-span-5">
                        <RevealAnimation direction="up" delay={0.3}>
                            <article className="prose prose-lg dark:prose-invert max-w-none text-secondary/80 dark:text-white/70">
                                <h2 className="text-heading-4 mb-4 dark:text-white">SEO Trafik Değeri Hesaplama Nedir?</h2>
                                <p className="mb-6">
                                    SEO Trafik Değeri Hesaplama işlemleri, dijital varlıklarınızın veya e-ticaret süreçlerinizin en önemli performans göstergelerinden birini analiz etmenizi sağlar. Doğru hesaplamalar sayesinde karar alma sürecinizi veri odaklı ve net bir şekilde yönetebilirsiniz.
                                </p>
                                <h3 className="text-heading-5 mb-3 dark:text-white">Neden Önemlidir?</h3>
                                <ul className="list-disc pl-5 mb-6 space-y-2">
                                    <li>Hızlı strateji geliştirmenizi sağlar.</li>
                                    <li>Maliyet analizi konusunda öngörü kazandırır.</li>
                                    <li>Büyüme metriklerini somut rakamlara döker.</li>
                                </ul>
                                <h3 className="text-heading-5 mb-3 dark:text-white">Nasıl Kullanılır?</h3>
                                <p>
                                    Sol taraftaki hesaplama aracına ilgili değerleri girdiğinizde algoritmamız anında en doğru formülü uygulayarak size sonucu gösterir. Buraya dilediğiniz şekilde detaylı SEO içeriği ekleyebilirsiniz.
                                </p>
                            </article>
                        </RevealAnimation>
                    </div>

                </div>

            </div>
        </main>
    );
};

export default SeoTrafikDegeriHesaplamaPage;
