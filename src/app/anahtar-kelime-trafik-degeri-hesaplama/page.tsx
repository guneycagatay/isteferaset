'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const AnahtarKelimeTrafikDegeriHesaplamaPage = () => {
    const [aramaHacmi, setAramaHacmi] = useState<number | ''>('');
    const [cpcDegei, setCpcDegei] = useState<number | ''>('');
    const [hedeflenenSira, setHedeflenenSira] = useState<number>(1);
    const [sonuc, setSonuc] = useState<{
        trafik: number;
        deger: number;
    } | null>(null);

    // Ortalama CTR oranları (Google sıralamasına göre)
    const ctrOranlari: { [key: number]: number } = {
        1: 31.7, 2: 24.7, 3: 18.6, 4: 13.6, 5: 9.5,
        6: 6.2, 7: 4.1, 8: 3.1, 9: 2.4, 10: 2.1
    };

    const hesapla = () => {
        if (aramaHacmi && cpcDegei) {
            const ctr = ctrOranlari[hedeflenenSira] || 1;
            const tahminiTrafik = Number(aramaHacmi) * (ctr / 100);
            const trafikDegeri = tahminiTrafik * Number(cpcDegei);

            setSonuc({
                trafik: Math.round(tahminiTrafik),
                deger: trafikDegeri
            });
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
                                Anahtar Kelime Trafik Değeri Hesaplama
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                Seçtiğiniz bir anahtar kelimenin Google'daki finansal değerini, arama hacmi ve reklam maliyetlerini (CPC) baz alarak anında hesaplayın.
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
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Aylık Arama Hacmi</label>
                                            <input
                                                type="number"
                                                value={aramaHacmi}
                                                onChange={(e) => setAramaHacmi(e.target.value === '' ? '' : Number(e.target.value))}
                                                className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30 dark:placeholder:text-white/20"
                                                placeholder="Örn: 5000"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Tıklama Başı Maliyet (CPC) (₺)</label>
                                            <input
                                                type="number"
                                                value={cpcDegei}
                                                onChange={(e) => setCpcDegei(e.target.value === '' ? '' : Number(e.target.value))}
                                                className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30 dark:placeholder:text-white/20"
                                                placeholder="Örn: 4.50"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Hedeflenen Google Sıralaması</label>
                                        <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((sira) => (
                                                <button
                                                    key={sira}
                                                    onClick={() => setHedeflenenSira(sira)}
                                                    className={`py-3 rounded-lg text-sm font-bold transition-all ${hedeflenenSira === sira ? 'bg-cyan-500 text-white' : 'bg-white/30 dark:bg-white/5 dark:text-white hover:bg-white/50'}`}
                                                >
                                                    {sira}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <button onClick={hesapla} className="btn btn-primary w-full py-4 text-lg">Hesapla</button>
                                </div>

                                {sonuc && (
                                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="p-6 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-2xl text-center border border-cyan-500/20">
                                            <span className="block text-xs text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-1 font-bold">Tahmini Aylık Trafik</span>
                                            <span className="text-2xl font-bold text-cyan-500">
                                                {sonuc.trafik.toLocaleString('tr-TR')} <small className="text-sm font-normal">Ziyaret</small>
                                            </span>
                                        </div>
                                        <div className="p-6 bg-green-500/10 dark:bg-green-500/20 rounded-2xl text-center border border-green-500/20">
                                            <span className="block text-xs text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-1 font-bold">Aylık Trafik Değeri</span>
                                            <span className="text-2xl font-bold text-green-500">
                                                {sonuc.deger.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ₺
                                            </span>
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
                                <h2 className="text-heading-4 mb-4 dark:text-white">Anahtar Kelime Trafik Değeri Hesaplama Nedir?</h2>
                                <p className="mb-6">
                                    Anahtar Kelime Trafik Değeri Hesaplama işlemleri, dijital varlıklarınızın veya e-ticaret süreçlerinizin en önemli performans göstergelerinden birini analiz etmenizi sağlar. Doğru hesaplamalar sayesinde karar alma sürecinizi veri odaklı ve net bir şekilde yönetebilirsiniz.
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

export default AnahtarKelimeTrafikDegeriHesaplamaPage;
