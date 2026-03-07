'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const YuzdeHesaplayiciPage = () => {
    // Mode 1: A'nın %B'si kaçtır?
    const [num1A, setNum1A] = useState<number | ''>('');
    const [num1B, setNum1B] = useState<number | ''>('');
    const [res1, setRes1] = useState<number | null>(null);

    // Mode 2: A, B'nin yüzde kaçıdır?
    const [num2A, setNum2A] = useState<number | ''>('');
    const [num2B, setNum2B] = useState<number | ''>('');
    const [res2, setRes2] = useState<number | null>(null);

    // Mode 3: A'dan B'ye değişim oranı nedir?
    const [num3A, setNum3A] = useState<number | ''>('');
    const [num3B, setNum3B] = useState<number | ''>('');
    const [res3, setRes3] = useState<number | null>(null);

    const calc1 = () => {
        if (num1A && num1B) setRes1((Number(num1A) * Number(num1B)) / 100);
    };

    const calc2 = () => {
        if (num2A && num2B && Number(num2B) !== 0) setRes2((Number(num2A) / Number(num2B)) * 100);
    };

    const calc3 = () => {
        if (num3A && num3B && Number(num3A) !== 0) setRes3(((Number(num3B) - Number(num3A)) / Number(num3A)) * 100);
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
                                Yüzde Hesaplayıcı
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                Pazarlama metriklerini, artış oranlarını ve finansal yüzdeleri saniyeler içinde hesaplayın.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {/* Mode 1 */}
                    <RevealAnimation direction="up" delay={0.2}>
                        <div className="p-8 bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] h-full flex flex-col shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
                            <h3 className="text-xl font-bold dark:text-white mb-6">A'nın %B'si Kaçtır?</h3>
                            <div className="space-y-4 mb-6">
                                <input type="number" value={num1A} onChange={(e) => setNum1A(e.target.value === '' ? '' : Number(e.target.value))} className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-3 dark:text-white" placeholder="Sayı (A)" />
                                <input type="number" value={num1B} onChange={(e) => setNum1B(e.target.value === '' ? '' : Number(e.target.value))} className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-3 dark:text-white" placeholder="Yüzde (B)" />
                                <button onClick={calc1} className="btn btn-primary w-full py-3">Hesapla</button>
                            </div>
                            {res1 !== null && (
                                <div className="mt-auto p-4 bg-cyan-500/10 rounded-2xl text-center border border-cyan-500/20">
                                    <span className="block text-xs uppercase font-bold text-secondary/60 dark:text-white/60 mb-1">Sonuç</span>
                                    <span className="text-2xl font-bold text-cyan-500">{res1.toLocaleString('tr-TR')}</span>
                                </div>
                            )}
                        </div>
                    </RevealAnimation>

                    {/* Mode 2 */}
                    <RevealAnimation direction="up" delay={0.3}>
                        <div className="p-8 bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] h-full flex flex-col shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
                            <h3 className="text-xl font-bold dark:text-white mb-6">A, B'nin Yüzde Kaçıdır?</h3>
                            <div className="space-y-4 mb-6">
                                <input type="number" value={num2A} onChange={(e) => setNum2A(e.target.value === '' ? '' : Number(e.target.value))} className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-3 dark:text-white" placeholder="Sayı (A)" />
                                <input type="number" value={num2B} onChange={(e) => setNum2B(e.target.value === '' ? '' : Number(e.target.value))} className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-3 dark:text-white" placeholder="Sayı (B)" />
                                <button onClick={calc2} className="btn btn-primary w-full py-3">Hesapla</button>
                            </div>
                            {res2 !== null && (
                                <div className="mt-auto p-4 bg-cyan-500/10 rounded-2xl text-center border border-cyan-500/20">
                                    <span className="block text-xs uppercase font-bold text-secondary/60 dark:text-white/60 mb-1">Sonuç</span>
                                    <span className="text-2xl font-bold text-cyan-500">%{res2.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}</span>
                                </div>
                            )}
                        </div>
                    </RevealAnimation>

                    {/* Mode 3 */}
                    <RevealAnimation direction="up" delay={0.4}>
                        <div className="p-8 bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] h-full flex flex-col shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
                            <h3 className="text-xl font-bold dark:text-white mb-6">Değişim Oranı Nedir?</h3>
                            <div className="space-y-4 mb-6">
                                <input type="number" value={num3A} onChange={(e) => setNum3A(e.target.value === '' ? '' : Number(e.target.value))} className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-3 dark:text-white" placeholder="İlk Sayı (A)" />
                                <input type="number" value={num3B} onChange={(e) => setNum3B(e.target.value === '' ? '' : Number(e.target.value))} className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-3 dark:text-white" placeholder="Son Sayı (B)" />
                                <button onClick={calc3} className="btn btn-primary w-full py-3">Hesapla</button>
                            </div>
                            {res3 !== null && (
                                <div className="mt-auto p-4 bg-cyan-500/10 rounded-2xl text-center border border-cyan-500/20">
                                    <span className="block text-xs uppercase font-bold text-secondary/60 dark:text-white/60 mb-1">Sonuç</span>
                                    <span className={`text-2xl font-bold ${res3 >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                        {res3 >= 0 ? '+' : ''}{res3.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}%
                                    </span>
                                </div>
                            )}
                        </div>
                    </RevealAnimation>

                </div>

            </div>
        </main>
    );
};

export default YuzdeHesaplayiciPage;
