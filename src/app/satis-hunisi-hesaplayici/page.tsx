'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const SatisHunisiHesaplayiciPage = () => {
    const [ziyaretci, setZiyaretci] = useState<number | ''>('');
    const [leads, setLeads] = useState<number | ''>('');
    const [satislar, setSatislar] = useState<number | ''>('');

    const leadRate = ziyaretci && leads ? (Number(leads) / Number(ziyaretci)) * 100 : 0;
    const salesRate = leads && satislar ? (Number(satislar) / Number(leads)) * 100 : 0;
    const totalRate = ziyaretci && satislar ? (Number(satislar) / Number(ziyaretci)) * 100 : 0;

    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[160px] pb-[100px]">
            <div className="main-container">

                <section className="mb-12 max-w-4xl mx-auto text-center">
                    <RevealAnimation direction="up" delay={0.1}>
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
                            <span className="badge badge-cyan mb-4 inline-block uppercase tracking-[0.2em] text-[10px] font-bold">Dijital Pazarlama Araçları</span>
                            <h1 className="text-heading-3 md:text-heading-2 font-bold dark:text-white mb-4">
                                Satış Hunisi (Funnel) Performans Hesaplayıcı
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                Ziyaretçiden satışa giden yolculuktaki kayıpları ve dönüşüm oranlarını her aşamada analiz edin.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-5">
                        <RevealAnimation direction="up" delay={0.2}>
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
                                <h3 className="text-2xl font-bold dark:text-white mb-6">Huni Verileri</h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">1. Aşama: Toplam Ziyaretçi</label>
                                        <input
                                            type="number"
                                            value={ziyaretci}
                                            onChange={(e) => setZiyaretci(e.target.value === '' ? '' : Number(e.target.value))}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                            placeholder="Örn: 10000"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">2. Aşama: Toplam Lead (Talep)</label>
                                        <input
                                            type="number"
                                            value={leads}
                                            onChange={(e) => setLeads(e.target.value === '' ? '' : Number(e.target.value))}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                            placeholder="Örn: 800"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">3. Aşama: Toplam Satış</label>
                                        <input
                                            type="number"
                                            value={satislar}
                                            onChange={(e) => setSatislar(e.target.value === '' ? '' : Number(e.target.value))}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30"
                                            placeholder="Örn: 100"
                                        />
                                    </div>
                                </div>
                            </div>
                        </RevealAnimation>
                    </div>

                    <div className="lg:col-span-7">
                        <RevealAnimation direction="up" delay={0.3}>
                            <div className="space-y-6">
                                {/* Visual Funnel */}
                                <div className="relative p-10 bg-gradient-to-br from-white/40 to-white/10 dark:from-white/5 dark:to-white/0 backdrop-blur-md rounded-[32px] border border-white/40 dark:border-white/5">
                                    <div className="flex flex-col items-center gap-4">
                                        {/* Top */}
                                        <div className="w-full max-w-[400px] p-4 bg-cyan-500/20 border border-cyan-500/40 rounded-xl text-center">
                                            <span className="text-secondary/60 dark:text-white/60 text-xs uppercase font-bold">Farkındalık (Ziyaretçi)</span>
                                            <h4 className="text-xl font-bold dark:text-white">{ziyaretci || 0}</h4>
                                        </div>
                                        <div className="text-cyan-500/40">▼ %{leadRate.toFixed(1)}</div>
                                        {/* Mid */}
                                        <div className="w-[85%] max-w-[340px] p-4 bg-cyan-500/40 border border-cyan-500/60 rounded-xl text-center shadow-lg">
                                            <span className="text-secondary/60 dark:text-white/60 text-xs uppercase font-bold">İlgi (Lead)</span>
                                            <h4 className="text-xl font-bold dark:text-white">{leads || 0}</h4>
                                        </div>
                                        <div className="text-cyan-500/40">▼ %{salesRate.toFixed(1)}</div>
                                        {/* Bottom */}
                                        <div className="w-[70%] max-w-[280px] p-4 bg-cyan-500 border border-cyan-400 rounded-xl text-center shadow-[0_0_24px_rgba(6,182,212,0.4)]">
                                            <span className="text-white/70 text-xs uppercase font-bold">Dönüşüm (Satış)</span>
                                            <h4 className="text-xl font-bold text-white">{satislar || 0}</h4>
                                        </div>
                                    </div>
                                </div>

                                {/* Results Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="p-6 bg-white/50 dark:bg-white/5 border border-white/60 dark:border-white/10 rounded-2xl">
                                        <span className="text-xs font-bold text-secondary/50 dark:text-white/40 uppercase">Lead Dönüşüm Oranı</span>
                                        <h5 className="text-2xl font-bold dark:text-white mt-1">%{leadRate.toFixed(2)}</h5>
                                    </div>
                                    <div className="p-6 bg-white/50 dark:bg-white/5 border border-white/60 dark:border-white/10 rounded-2xl">
                                        <span className="text-xs font-bold text-secondary/50 dark:text-white/40 uppercase">Satış Dönüşüm Oranı</span>
                                        <h5 className="text-2xl font-bold dark:text-white mt-1">%{salesRate.toFixed(2)}</h5>
                                    </div>
                                    <div className="p-6 bg-white/50 dark:bg-white/5 border border-white/60 dark:border-white/10 rounded-2xl md:col-span-2">
                                        <span className="text-xs font-bold text-secondary/50 dark:text-white/40 uppercase">Toplam Huni Verimliliği (CR)</span>
                                        <h5 className="text-3xl font-bold text-cyan-500 mt-1">%{totalRate.toFixed(2)}</h5>
                                    </div>
                                </div>
                            </div>
                        </RevealAnimation>
                    </div>
                </div>

            </div>
        </main>
    );
};

export default SatisHunisiHesaplayiciPage;
