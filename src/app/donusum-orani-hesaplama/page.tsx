'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const DonusumOraniHesaplamaPage = () => {
    const [ziyaretci, setZiyaretci] = useState<number | ''>('');
    const [aksiyon, setAksiyon] = useState<number | ''>('');
    const [sonuc, setSonuc] = useState<number | null>(null);

    const hesapla = () => {
        if (ziyaretci && aksiyon && Number(ziyaretci) > 0) {
            const cr = (Number(aksiyon) / Number(ziyaretci)) * 100;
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
                                Dönüşüm Oranı (Conversion Rate) Hesaplama
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                Web sitenizi ziyaret eden kullanıcıların yüzde kaçının hedeflenen aksiyonu (satış, kayıt vb.) gerçekleştirdiğini ölçün.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7">
                        <RevealAnimation direction="up" delay={0.2}>
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
                                <h3 className="text-2xl font-bold dark:text-white mb-6">Performans Verileri</h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Toplam Ziyaretçi Sayısı</label>
                                        <input
                                            type="number"
                                            value={ziyaretci}
                                            onChange={(e) => setZiyaretci(e.target.value === '' ? '' : Number(e.target.value))}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                            placeholder="Örn: 50000"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Toplam Dönüşüm Sayısı</label>
                                        <input
                                            type="number"
                                            value={aksiyon}
                                            onChange={(e) => setAksiyon(e.target.value === '' ? '' : Number(e.target.value))}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                            placeholder="Örn: 1000"
                                        />
                                    </div>
                                    <button onClick={hesapla} className="btn btn-primary w-full py-4 text-lg">Hesapla</button>
                                </div>

                                {sonuc !== null && (
                                    <div className="mt-8 p-6 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-2xl text-center border border-cyan-500/20">
                                        <span className="block text-sm text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-2 font-bold">Dönüşüm Oranı (CR)</span>
                                        <span className="text-4xl font-bold text-cyan-500">
                                            %{sonuc.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}
                                        </span>
                                        <p className="mt-2 text-sm text-secondary/70 dark:text-white/60">
                                            Site etkileşim gücünüzün performans göstergesi.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </RevealAnimation>
                    </div>

                    <div className="lg:col-span-5">
                        <RevealAnimation direction="up" delay={0.3}>
                            <article className="prose prose-lg dark:prose-invert max-w-none text-secondary/80 dark:text-white/70">
                                <h2 className="text-heading-4 mb-4 dark:text-white">Dönüşüm Oranı Nedir?</h2>
                                <p className="mb-6">
                                    Dönüşüm Oranı (Conversion Rate), dijital pazarlamada web sitenizin veya reklamlarınızın hedefe ulaşma verimliliğini gösterir. Sadece trafik çekmek değil, o trafiği hedefe yönlendirmek başarının asıl anahtarıdır.
                                </p>
                                <h3 className="text-heading-5 mb-3 dark:text-white">Neden Ölçülmeli?</h3>
                                <ul className="list-disc pl-5 mb-6 space-y-2">
                                    <li>Kullanıcı deneyimi (UX) kalitesini ölçer.</li>
                                    <li>Satış hunisindeki tıkanıklıkları gösterir.</li>
                                    <li>Düşük maliyetle daha fazla kâr sağlar (CRO).</li>
                                </ul>
                                <h3 className="text-heading-5 mb-3 dark:text-white">Formül</h3>
                                <p className="bg-white/30 dark:bg-white/5 p-4 rounded-xl border border-secondary/10 dark:border-white/10 font-mono text-sm leading-relaxed">
                                    CR = (Dönüşüm Sayısı / Ziyaretçi Sayısı) x 100
                                </p>
                            </article>
                        </RevealAnimation>
                    </div>
                </div>

            </div>
        </main>
    );
};

export default DonusumOraniHesaplamaPage;
