'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const RoasHesaplamaPage = () => {
    const [gelir, setGelir] = useState<number | ''>('');
    const [reklamGideri, setReklamGideri] = useState<number | ''>('');
    const [sonuc, setSonuc] = useState<number | null>(null);

    const hesapla = () => {
        if (gelir && reklamGideri && Number(reklamGideri) !== 0) {
            const roas = (Number(gelir) / Number(reklamGideri)) * 100;
            setSonuc(roas);
        }
    };

    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[160px] pb-[100px]">
            <div className="main-container">

                {/* Header Section (Glassmorphism) */}
                <section className="mb-12 max-w-4xl mx-auto">
                    <RevealAnimation direction="up" delay={0.1}>
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-12 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
                            <span className="badge badge-cyan mb-4 inline-block uppercase tracking-[0.2em] text-[10px] font-bold">Dijital Pazarlama Araçları</span>
                            <h1 className="text-heading-3 md:text-heading-2 font-bold dark:text-white mb-4">
                                ROAS Hesaplama
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                Reklam harcamalarınızın getirisini (Return on Ad Spend) hesaplayarak kampanyalarınızın kârlılığını ölçün.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Calculator Area (Glassmorphism Form) */}
                    <div className="lg:col-span-7">
                        <RevealAnimation direction="up" delay={0.2}>
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
                                <h3 className="text-2xl font-bold dark:text-white mb-6">Hesaplama Paneli</h3>

                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Toplam Gelir (₺)</label>
                                            <input
                                                type="number"
                                                value={gelir}
                                                onChange={(e) => setGelir(e.target.value === '' ? '' : Number(e.target.value))}
                                                className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30 dark:placeholder:text-white/20"
                                                placeholder="Örn: 5000"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Reklam Gideri (₺)</label>
                                            <input
                                                type="number"
                                                value={reklamGideri}
                                                onChange={(e) => setReklamGideri(e.target.value === '' ? '' : Number(e.target.value))}
                                                className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30 dark:placeholder:text-white/20"
                                                placeholder="Örn: 1000"
                                            />
                                        </div>
                                    </div>
                                    <button onClick={hesapla} className="btn btn-primary w-full py-4 text-lg">Hesapla</button>
                                </div>

                                {sonuc !== null && (
                                    <div className="mt-8 p-6 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-2xl text-center border border-cyan-500/20">
                                        <span className="block text-sm text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-2 font-bold">ROAS Değeri</span>
                                        <span className="text-4xl font-bold text-cyan-500">
                                            %{sonuc.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}
                                        </span>
                                        <span className={`block mt-2 text-sm font-medium ${sonuc >= 400 ? 'text-green-500' : 'text-orange-500'}`}>
                                            {sonuc >= 400 ? 'Mükemmel Performans!' : 'Geliştirilebilir Performans'}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </RevealAnimation>
                    </div>

                    {/* SEO / Content Area Right Side */}
                    <div className="lg:col-span-5">
                        <RevealAnimation direction="up" delay={0.3}>
                            <article className="prose prose-lg dark:prose-invert max-w-none text-secondary/80 dark:text-white/70">
                                <h2 className="text-heading-4 mb-4 dark:text-white">ROAS Nedir?</h2>
                                <p className="mb-6">
                                    ROAS (Return on Ad Spend), dijital pazarlamada her 1 birimlik reklam harcaması karşılığında kazanılan brüt gelir oranını ifade eder. Kampanya başarısını ölçen en temel metriklerden biridir.
                                </p>
                                <h3 className="text-heading-5 mb-3 dark:text-white">Formül</h3>
                                <p className="bg-white/30 dark:bg-white/5 p-4 rounded-xl border border-secondary/10 dark:border-white/10 font-mono text-sm mb-6">
                                    ROAS = (Reklam Geliri / Reklam Gideri) x 100
                                </p>
                                <h3 className="text-heading-5 mb-3 dark:text-white">İdeal ROAS Kaç Olmalı?</h3>
                                <p>
                                    İdeal ROAS sektöre göre değişmekle birlikte genel kabul gören oranlar:<br />
                                    - <strong>%400 ve üzeri:</strong> Karlı ve başarılı.<br />
                                    - <strong>%200 - %300:</strong> Başabaş noktası veya düşük kar.<br />
                                    - <strong>%100 altı:</strong> Zarar durumu.
                                </p>
                            </article>
                        </RevealAnimation>
                    </div>

                </div>

            </div>
        </main>
    );
};

export default RoasHesaplamaPage;
