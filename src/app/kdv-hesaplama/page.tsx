'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

type Mod = 'haric-dahil' | 'dahil-haric' | 'sadece-kdv';

const KdvHesaplamaPage = () => {
    const [mod, setMod] = useState<Mod>('haric-dahil');
    const [tutar, setTutar] = useState<number | ''>('');
    const [kdvOrani, setKdvOrani] = useState<number>(20);
    const [sonuc, setSonuc] = useState<{
        anaTutar: number;
        kdvTutari: number;
        toplamTutar: number;
    } | null>(null);

    const hesapla = () => {
        if (tutar === '') return;
        const n = Number(tutar);
        let ana: number, kdv: number, toplam: number;

        if (mod === 'haric-dahil') {
            // KDV Hariç → KDV Dahil
            ana = n;
            kdv = n * (kdvOrani / 100);
            toplam = n + kdv;
        } else if (mod === 'dahil-haric') {
            // KDV Dahil → KDV Hariç
            toplam = n;
            ana = n / (1 + kdvOrani / 100);
            kdv = toplam - ana;
        } else {
            // Sadece KDV tutarını hesapla (KDV Hariç girilir)
            ana = n;
            kdv = n * (kdvOrani / 100);
            toplam = n + kdv;
        }

        setSonuc({ anaTutar: ana, kdvTutari: kdv, toplamTutar: toplam });
    };

    const tabs: { key: Mod; label: string }[] = [
        { key: 'haric-dahil', label: 'KDV Hariç Tutardan' },
        { key: 'dahil-haric', label: 'KDV Dahil Tutardan' },
        { key: 'sadece-kdv', label: 'Sadece KDV Tutarı' },
    ];

    const inputLabel =
        mod === 'dahil-haric' ? 'KDV Dahil Tutar (₺)' : 'KDV Hariç Tutar (₺)';

    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[160px] pb-[100px]">
            <div className="main-container">

                {/* Header */}
                <section className="mb-12 max-w-4xl mx-auto">
                    <RevealAnimation direction="up" delay={0.1}>
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-12 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
                            <span className="badge badge-cyan mb-4 inline-block uppercase tracking-[0.2em] text-[10px] font-bold">İşletme & Finans Araçları</span>
                            <h1 className="text-heading-3 md:text-heading-2 font-bold dark:text-white mb-4">
                                KDV Hesaplama Aracı
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                KDV ekle, KDV çıkar veya sadece vergi tutarını hesapla — hepsi tek araçta.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Calculator */}
                    <div className="lg:col-span-7">
                        <RevealAnimation direction="up" delay={0.2}>
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">

                                {/* Tab Switcher */}
                                <div className="flex flex-col sm:flex-row bg-white/30 dark:bg-black/20 p-1 rounded-2xl mb-8 gap-1">
                                    {tabs.map(({ key, label }) => (
                                        <button
                                            key={key}
                                            onClick={() => { setMod(key); setSonuc(null); setTutar(''); }}
                                            className={`flex-1 py-3 px-2 rounded-xl text-sm font-bold transition-all ${mod === key ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20' : 'dark:text-white/60 hover:bg-white/20'}`}
                                        >
                                            {label}
                                        </button>
                                    ))}
                                </div>

                                <div className="space-y-6">
                                    {/* Amount Input */}
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">{inputLabel}</label>
                                        <input
                                            type="number"
                                            value={tutar}
                                            onChange={(e) => { setTutar(e.target.value === '' ? '' : Number(e.target.value)); setSonuc(null); }}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30 dark:placeholder:text-white/20"
                                            placeholder="Örn: 1000"
                                        />
                                    </div>

                                    {/* KDV Rate Buttons */}
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-3 ml-1">KDV Oranı (%)</label>
                                        <div className="grid grid-cols-4 gap-3">
                                            {[1, 10, 20].map((oran) => (
                                                <button
                                                    key={oran}
                                                    onClick={() => { setKdvOrani(oran); setSonuc(null); }}
                                                    className={`py-3 rounded-xl font-bold transition-all border ${kdvOrani === oran ? 'bg-cyan-500 text-white border-cyan-500 shadow-lg shadow-cyan-500/20' : 'bg-white/50 dark:bg-white/5 dark:text-white border-secondary/10 dark:border-white/10 hover:bg-white/80 dark:hover:bg-white/10'}`}
                                                >
                                                    %{oran}
                                                </button>
                                            ))}
                                            <input
                                                type="number"
                                                value={kdvOrani}
                                                onChange={(e) => { setKdvOrani(Number(e.target.value)); setSonuc(null); }}
                                                className="bg-white/50 dark:bg-white/5 border border-secondary/10 dark:border-white/10 rounded-xl p-3 text-center dark:text-white outline-none focus:ring-2 focus:ring-cyan-500 transition-all font-bold"
                                                placeholder="Özel"
                                            />
                                        </div>
                                    </div>

                                    <button onClick={hesapla} className="btn btn-primary w-full py-4 text-lg">Hesapla</button>
                                </div>

                                {/* Results */}
                                {sonuc && (
                                    <div className="mt-8 space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="p-5 bg-white/50 dark:bg-white/5 rounded-2xl border border-secondary/10 dark:border-white/10 text-center">
                                                <span className="block text-xs text-secondary/60 dark:text-white/50 uppercase tracking-widest mb-1 font-bold">KDV Hariç Tutar</span>
                                                <span className="text-xl font-bold dark:text-white">
                                                    {sonuc.anaTutar.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₺
                                                </span>
                                            </div>
                                            <div className="p-5 bg-white/50 dark:bg-white/5 rounded-2xl border border-secondary/10 dark:border-white/10 text-center">
                                                <span className="block text-xs text-secondary/60 dark:text-white/50 uppercase tracking-widest mb-1 font-bold">Hesaplanan KDV</span>
                                                <span className="text-xl font-bold text-cyan-500">
                                                    {sonuc.kdvTutari.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₺
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-6 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-2xl text-center border border-cyan-500/30">
                                            <span className="block text-sm text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-2 font-bold">KDV Dahil Toplam</span>
                                            <span className="text-3xl font-bold text-cyan-500">
                                                {sonuc.toplamTutar.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₺
                                            </span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </RevealAnimation>
                    </div>

                    {/* Content / SEO Area */}
                    <div className="lg:col-span-5">
                        <RevealAnimation direction="up" delay={0.3}>
                            <article className="prose prose-lg dark:prose-invert max-w-none text-secondary/80 dark:text-white/70">
                                <h2 className="text-heading-4 mb-4 dark:text-white">KDV Hesaplama Nedir?</h2>
                                <p className="mb-6">
                                    Katma Değer Vergisi (KDV), mal ve hizmet satışları üzerinden devlete ödenen bir tüketim vergisidir. Türkiye'de başlıca %1, %10 ve %20 oranlarında uygulanır.
                                </p>
                                <h3 className="text-heading-5 mb-3 dark:text-white">3 Mod, Tek Araç</h3>
                                <ul className="list-disc pl-5 mb-6 space-y-2">
                                    <li><strong>KDV Hariç → Dahil:</strong> Net fiyata KDV ekleyerek müşteri fiyatını bulun.</li>
                                    <li><strong>KDV Dahil → Hariç:</strong> Fatura veya alış fiyatından vergiyi ayıklayın.</li>
                                    <li><strong>Sadece KDV Tutarı:</strong> Ödeyeceğiniz vergiyi anlık görün.</li>
                                </ul>
                                <h3 className="text-heading-5 mb-3 dark:text-white">Türkiye'deki KDV Oranları</h3>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>%1:</strong> Temel gıda ürünleri, tarım ürünleri</li>
                                    <li><strong>%10:</strong> Bazı gıda ve sağlık ürünleri</li>
                                    <li><strong>%20:</strong> Genel oran (elektronik, hizmetler vb.)</li>
                                </ul>
                            </article>
                        </RevealAnimation>
                    </div>

                </div>

            </div>
        </main>
    );
};

export default KdvHesaplamaPage;
