'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const SeoPotansiyelTrafikHesaplayiciPage = () => {
    const [aylikAramaHacmi, setAylikAramaHacmi] = useState<number | ''>('');
    const [hedeflenenSira, setHedeflenenSira] = useState<number | ''>('');
    const [tahminiOrganikTrafik, setTahminiOrganikTrafik] = useState<number>(0);
    const [hesaplandi, setHesaplandi] = useState<boolean>(false);

    // Ortalama CTR oranları (Google sıralamasına göre)
    const ctrOranlari: { [key: number]: number } = {
        1: 31.7, // 1. sıra ~%31.7
        2: 24.7, // 2. sıra ~%24.7
        3: 18.6, // 3. sıra ~%18.6
        4: 13.6, // 4. sıra ~%13.6
        5: 9.5,  // 5. sıra ~%9.5
        6: 6.2,  // 6. sıra ~%6.2
        7: 4.1,  // 7. sıra ~%4.1
        8: 3.1,  // 8. sıra ~%3.1
        9: 2.4,  // 9. sıra ~%2.4
        10: 2.1, // 10. sıra ~%2.1
    };

    const hesapla = () => {
        if (aylikAramaHacmi && hedeflenenSira) {
            const sira = Number(hedeflenenSira);
            // 1-10 arası değilse ortalama %1 varsay
            const ctr = ctrOranlari[sira] || 1.0;

            // Tahmini Organik Trafik = Arama Hacmi * (CTR / 100)
            const trafik = Number(aylikAramaHacmi) * (ctr / 100);

            setTahminiOrganikTrafik(Math.round(trafik));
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
                                SEO Potansiyel Trafik Hesaplayıcı
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                İçeriğiniz Google'da belirlediğiniz sıraya geldiğinde aylık ne kadar organik trafik çekeceğini arama hacmi ve sektörel ortalama Tıklanma Oranı (CTR) verileriyle hesaplayın.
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
                                            placeholder="Örn: 10000"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Hedeflenen Sıralama (1 - 10)</label>
                                        <select
                                            value={hedeflenenSira}
                                            onChange={(e) => setHedeflenenSira(Number(e.target.value))}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
                                        >
                                            <option value="" disabled className="text-gray-900">Sıra Seçiniz</option>
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(sira => (
                                                <option key={sira} value={sira} className="text-gray-900">{sira}. Sıra</option>
                                            ))}
                                            <option value="11" className="text-gray-900">10. Sıradan Daha Düşük</option>
                                        </select>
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
                                    <div className="mt-8 p-6 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-2xl text-center border border-cyan-500/20">
                                        <span className="block text-sm text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-2 font-bold">Aylık Potansiyel Trafik</span>
                                        <span className="text-4xl font-bold text-cyan-500">
                                            {tahminiOrganikTrafik.toLocaleString('tr-TR')}
                                        </span>
                                        <span className="block text-sm mt-2 text-secondary/60 dark:text-white/50">Tahmini olarak sitenize gelecek aylık organik ziyaretçi sayısı.</span>
                                    </div>
                                )}
                            </div>
                        </RevealAnimation>
                    </div>

                    {/* SEO / Content Area Right Side */}
                    <div className="lg:col-span-5">
                        <RevealAnimation direction="up" delay={0.3}>
                            <article className="prose prose-lg dark:prose-invert max-w-none text-secondary/80 dark:text-white/70">
                                <h2 className="text-heading-4 mb-4 dark:text-white">SEO Potansiyel Trafik Hesaplayıcı Nedir?</h2>
                                <p className="mb-6">
                                    SEO Potansiyel Trafik Hesaplayıcı işlemleri, dijital varlıklarınızın veya e-ticaret süreçlerinizin en önemli performans göstergelerinden birini analiz etmenizi sağlar. Doğru hesaplamalar sayesinde karar alma sürecinizi veri odaklı ve net bir şekilde yönetebilirsiniz.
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

export default SeoPotansiyelTrafikHesaplayiciPage;
