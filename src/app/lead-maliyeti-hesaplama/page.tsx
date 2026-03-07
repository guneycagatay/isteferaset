'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const LeadMaliyetiHesaplamaPage = () => {
    const [reklamGideri, setReklamGideri] = useState<number | ''>('');
    const [toplamLead, setToplamLead] = useState<number | ''>('');
    const [sonuc, setSonuc] = useState<number | null>(null);

    const hesapla = () => {
        if (reklamGideri && toplamLead && Number(toplamLead) > 0) {
            const cpl = Number(reklamGideri) / Number(toplamLead);
            setSonuc(cpl);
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
                                Lead Maliyeti (CPL) Hesaplama
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                Potansiyel müşteri başına ödediğiniz reklam maliyetini hesaplayarak bütçe verimliliğinizi ölçün.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-12">
                        <RevealAnimation direction="up" delay={0.2}>
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
                                <h3 className="text-2xl font-bold dark:text-white mb-6">Hesaplama</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Toplam Reklam Gideri (₺)</label>
                                            <input
                                                type="number"
                                                value={reklamGideri}
                                                onChange={(e) => setReklamGideri(e.target.value === '' ? '' : Number(e.target.value))}
                                                className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                                placeholder="Örn: 5000"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Toplam Lead (Talep) Sayısı</label>
                                            <input
                                                type="number"
                                                value={toplamLead}
                                                onChange={(e) => setToplamLead(e.target.value === '' ? '' : Number(e.target.value))}
                                                className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                                placeholder="Örn: 250"
                                            />
                                        </div>
                                        <button onClick={hesapla} className="btn btn-primary w-full py-4 text-lg">Hesapla</button>
                                    </div>

                                    <div className="flex flex-col justify-center">
                                        {sonuc !== null ? (
                                            <div className="p-10 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-3xl text-center border border-cyan-500/20">
                                                <span className="block text-sm text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-2 font-bold">CPL Değeri</span>
                                                <span className="text-5xl font-bold text-cyan-500">
                                                    {sonuc.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ₺
                                                </span>
                                                <p className="mt-4 text-secondary/70 dark:text-white/60 italic">
                                                    "Her bir potansiyel müşteri bu bedelle kazanıldı."
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="p-10 border-2 border-dashed border-secondary/10 dark:border-white/10 rounded-3xl text-center flex flex-center items-center justify-center">
                                                <p className="text-secondary/40 dark:text-white/30">Sonuç görmek için verileri girin.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </RevealAnimation>
                    </div>

                    <div className="lg:col-span-12 mt-8">
                        <RevealAnimation direction="up" delay={0.3}>
                            <article className="prose prose-lg dark:prose-invert max-w-none text-secondary/80 dark:text-white/70 bg-white/30 dark:bg-white/5 p-10 rounded-[32px] border border-white/60 dark:border-white/10">
                                <h2 className="text-heading-4 mb-4 dark:text-white">CPL Nedir?</h2>
                                <p className="mb-6">
                                    CPL (Cost Per Lead), bir işletmenin doğrudan satış yapmadan önce topladığı her bir potansiyel müşteri (lead) başına ödediği tutardır. Özellikle hizmet sektörü, gayrimenkul ve SaaS dünyasında başarının en temel göstergesidir.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="text-heading-5 mb-3 dark:text-white">Formül</h3>
                                        <p className="bg-white/50 dark:bg-black/20 p-4 rounded-xl border border-secondary/10 dark:border-white/10 font-mono text-sm">
                                            CPL = Reklam Gideri / Toplam Lead
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-heading-5 mb-3 dark:text-white">Lead Kalitesi</h3>
                                        <p>
                                            Sadece düşük CPL değil, bu leadlerin ne kadarının gerçek satışa dönüştüğü (CPA) de takip edilmelidir. Ucuz lead her zaman kârlı olmayabilir.
                                        </p>
                                    </div>
                                </div>
                            </article>
                        </RevealAnimation>
                    </div>
                </div>

            </div>
        </main>
    );
};

export default LeadMaliyetiHesaplamaPage;
