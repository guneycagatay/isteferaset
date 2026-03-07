'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const LandingPageDonusumHesaplamaPage = () => {
    const [ziyaretci, setZiyaretci] = useState<number | ''>('');
    const [donusum, setDonusum] = useState<number | ''>('');
    const [sonuc, setSonuc] = useState<number | null>(null);

    const hesapla = () => {
        if (ziyaretci && donusum && Number(ziyaretci) > 0) {
            const cr = (Number(donusum) / Number(ziyaretci)) * 100;
            setSonuc(cr);
        }
    };

    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[160px] pb-[100px]">
            <div className="main-container">

                <section className="mb-12 max-w-4xl mx-auto text-center">
                    <RevealAnimation direction="up" delay={0.1}>
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
                            <span className="badge badge-cyan mb-4 inline-block uppercase tracking-[0.2em] text-[10px] font-bold">Dijital Pazarlama Araçları</span>
                            <h1 className="text-heading-3 md:text-heading-2 font-bold dark:text-white mb-4">
                                Landing Page Dönüşüm Hesaplama
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                Varış sayfanızın (LP) performansını ve ziyaretçileri aksiyona dönüştürme başarısını analiz edin.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7">
                        <RevealAnimation direction="up" delay={0.2}>
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
                                <h3 className="text-2xl font-bold dark:text-white mb-6">Sayfa İstatistikleri</h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Landing Page'e Gelen Toplam Ziyaretçi</label>
                                        <input
                                            type="number"
                                            value={ziyaretci}
                                            onChange={(e) => setZiyaretci(e.target.value === '' ? '' : Number(e.target.value))}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                            placeholder="Örn: 5000"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Gerçekleşen Toplam Dönüşüm (Tıklama/Form)</label>
                                        <input
                                            type="number"
                                            value={donusum}
                                            onChange={(e) => setDonusum(e.target.value === '' ? '' : Number(e.target.value))}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                            placeholder="Örn: 250"
                                        />
                                    </div>
                                    <button onClick={hesapla} className="btn btn-primary w-full py-4 text-lg">Hemen Hesapla</button>
                                </div>

                                {sonuc !== null && (
                                    <div className="mt-8 p-6 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-2xl text-center border border-cyan-500/20">
                                        <span className="block text-sm text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-2 font-bold">LP Dönüşüm Oranı</span>
                                        <span className="text-4xl font-bold text-cyan-500">
                                            %{sonuc.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}
                                        </span>
                                        <p className={`mt-2 text-sm font-semibold ${sonuc >= 5 ? 'text-green-500' : 'text-orange-500'}`}>
                                            {sonuc >= 10 ? 'Efsanevi Performans!' : sonuc >= 5 ? 'Başarılı Seviye' : 'Optimize Edilmeli.'}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </RevealAnimation>
                    </div>

                    <div className="lg:col-span-5">
                        <RevealAnimation direction="up" delay={0.3}>
                            <article className="prose prose-lg dark:prose-invert max-w-none text-secondary/80 dark:text-white/70">
                                <h2 className="text-heading-4 mb-4 dark:text-white">Landing Page Optimizasyonu</h2>
                                <p className="mb-6">
                                    Landing Page (Varış Sayfası), reklamlarınızın bittiği ve satışın başladığı yerdir. Trafik satın almak kolaydır, ancak o trafiği ikna etmek asıl sanattır.
                                </p>
                                <h3 className="text-heading-5 mb-3 dark:text-white">İdeal Oranlar</h3>
                                <div className="space-y-4 text-sm">
                                    <p className="p-3 bg-white/30 dark:bg-white/5 rounded-xl border border-secondary/10 dark:border-white/10">
                                        <strong>%2 - %5 arası:</strong> Standart / Ortalama
                                    </p>
                                    <p className="p-3 bg-white/30 dark:bg-white/5 rounded-xl border border-secondary/10 dark:border-white/10">
                                        <strong>%5 - %10 arası:</strong> İyi / Üst Seviye
                                    </p>
                                    <p className="p-3 bg-white/30 dark:bg-white/5 rounded-xl border border-secondary/10 dark:border-white/10">
                                        <strong>%10+ üzeri:</strong> Olağanüstü (Unicorn)
                                    </p>
                                </div>
                            </article>
                        </RevealAnimation>
                    </div>
                </div>

            </div>
        </main>
    );
};

export default LandingPageDonusumHesaplamaPage;
