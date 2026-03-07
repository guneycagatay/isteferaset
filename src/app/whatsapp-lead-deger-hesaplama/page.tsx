'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const WhatsappLeadDegerHesaplamaPage = () => {
    const [leads, setLeads] = useState<number | ''>('');
    const [conversionRate, setConversionRate] = useState<number | ''>('');
    const [averageOrder, setAverageOrder] = useState<number | ''>('');
    const [sonuc, setSonuc] = useState<number | null>(null);

    const hesapla = () => {
        if (leads && conversionRate && averageOrder) {
            // Value = Leads * Conversion Rate * AOV
            const value = Number(leads) * (Number(conversionRate) / 100) * Number(averageOrder);
            setSonuc(value);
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
                                WhatsApp Lead Değer Hesaplama
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                WhatsApp üzerinden gelen mesajların ve taleplerin işletmeniz için oluşturduğu potansiyel değeri ölçün.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7">
                        <RevealAnimation direction="up" delay={0.2}>
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
                                <h3 className="text-2xl font-bold dark:text-white mb-6">WhatsApp Analizi</h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Gelen Toplam WhatsApp Mesajı (Lead)</label>
                                        <input
                                            type="number"
                                            value={leads}
                                            onChange={(e) => setLeads(e.target.value === '' ? '' : Number(e.target.value))}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                            placeholder="Örn: 500"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Mesajdan Satışa Dönüş Oranı (%)</label>
                                            <input
                                                type="number"
                                                value={conversionRate}
                                                onChange={(e) => setConversionRate(e.target.value === '' ? '' : Number(e.target.value))}
                                                className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                                placeholder="Örn: 20"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Ortalama Satış Tutarı (₺)</label>
                                            <input
                                                type="number"
                                                value={averageOrder}
                                                onChange={(e) => setAverageOrder(e.target.value === '' ? '' : Number(e.target.value))}
                                                className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                                placeholder="Örn: 1500"
                                            />
                                        </div>
                                    </div>
                                    <button onClick={hesapla} className="btn btn-primary w-full py-4 text-lg">Değeri Hesapla</button>
                                </div>

                                {sonuc !== null && (
                                    <div className="mt-8 p-6 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-2xl text-center border border-cyan-500/20">
                                        <span className="block text-sm text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-2 font-bold">WhatsApp Trafiği Potansiyel Değeri</span>
                                        <span className="text-4xl font-bold text-cyan-500">
                                            {sonuc.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ₺
                                        </span>
                                        <p className="mt-2 text-sm text-secondary/70 dark:text-white/60">
                                            "Bu leadlerin işletmenize beklenen toplam katkısı."
                                        </p>
                                    </div>
                                )}
                            </div>
                        </RevealAnimation>
                    </div>

                    <div className="lg:col-span-12 mt-8">
                        <RevealAnimation direction="up" delay={0.3}>
                            <article className="prose prose-lg dark:prose-invert max-w-none text-secondary/80 dark:text-white/70 bg-white/30 dark:bg-white/5 p-10 rounded-[32px] border border-white/40 dark:border-white/5">
                                <h2 className="text-heading-4 mb-4 dark:text-white">WhatsApp Lead Değeri Neden Hesaplanmalı?</h2>
                                <p className="mb-6">
                                    WhatsApp, Türkiye'deki en yüksek dönüşüm oranına sahip iletişim kanallarından biridir. Ancak çoğu zaman bu kanaldan gelen değer, CRM sistemlerine aktarılmadığı için "kayıp değer" olarak kalır. Bu araçla her bir mesajın maddi karşılığını görebilirsiniz.
                                </p>
                            </article>
                        </RevealAnimation>
                    </div>
                </div>

            </div>
        </main>
    );
};

export default WhatsappLeadDegerHesaplamaPage;
