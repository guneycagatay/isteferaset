'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState } from 'react';

const SeoKarakterSayaciPage = () => {
    const [text, setText] = useState('');
    const charCount = text.length;

    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[160px] pb-[100px]">
            <div className="main-container">

                {/* Header Section (Glassmorphism) */}
                <section className="mb-12 max-w-4xl mx-auto">
                    <RevealAnimation direction="up" delay={0.1}>
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-12 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
                            <span className="badge badge-cyan mb-4 inline-block uppercase tracking-[0.2em] text-[10px] font-bold">SEO Araçları</span>
                            <h1 className="text-heading-3 md:text-heading-2 font-bold dark:text-white mb-4">
                                SEO Karakter Sayacı
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                Meta başlık (Title) ve meta açıklama (Description) uzunluklarını Google standartlarına göre optimize edin.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Calculator Area (Glassmorphism Form) */}
                    <div className="lg:col-span-7">
                        <RevealAnimation direction="up" delay={0.2}>
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
                                <h3 className="text-2xl font-bold dark:text-white mb-6">Metin Girişi</h3>

                                <div className="space-y-6">
                                    <div>
                                        <textarea
                                            value={text}
                                            onChange={(e) => setText(e.target.value)}
                                            rows={6}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30 dark:placeholder:text-white/20"
                                            placeholder="Sayfa başlığınızı veya meta açıklamanızı buraya yapıştırın..."
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="p-6 bg-white/50 dark:bg-white/5 rounded-2xl border border-secondary/10 dark:border-white/10 text-center">
                                            <span className="block text-xs text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-1 font-bold">Toplam Karakter</span>
                                            <span className={`text-4xl font-bold ${charCount > 160 ? 'text-red-500' : 'text-cyan-500'}`}>
                                                {charCount}
                                            </span>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between p-3 bg-white/30 dark:bg-white/5 rounded-xl border border-secondary/5 dark:border-white/5">
                                                <span className="text-sm dark:text-white/70">Başlık (Title):</span>
                                                <span className={`text-sm font-bold ${charCount <= 60 ? 'text-green-500' : 'text-red-500'}`}>
                                                    {charCount}/60
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between p-3 bg-white/30 dark:bg-white/5 rounded-xl border border-secondary/5 dark:border-white/5">
                                                <span className="text-sm dark:text-white/70">Açıklama (Desc):</span>
                                                <span className={`text-sm font-bold ${charCount <= 160 ? 'text-green-500' : 'text-red-500'}`}>
                                                    {charCount}/160
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </RevealAnimation>
                    </div>

                    {/* SEO / Content Area Right Side */}
                    <div className="lg:col-span-5">
                        <RevealAnimation direction="up" delay={0.3}>
                            <article className="prose prose-lg dark:prose-invert max-w-none text-secondary/80 dark:text-white/70">
                                <h2 className="text-heading-4 mb-4 dark:text-white">SEO Karakter Sayacı Nedir?</h2>
                                <p className="mb-6">
                                    SEO Karakter Sayacı, web sayfalarınızın arama motoru sonuç listelerinde (SERP) nasıl görüneceğini optimize etmenize yardımcı olan kritik bir araçtır. Google, başlıklar için genellikle 60 karakter, açıklamalar için ise 160 karakter sınırı belirler.
                                </p>
                                <h3 className="text-heading-5 mb-3 dark:text-white">Neden Önemlidir?</h3>
                                <ul className="list-disc pl-5 mb-6 space-y-2">
                                    <li>Başlıkların arama sonuçlarında kesilmesini önler.</li>
                                    <li>Meta açıklamaların tam olarak okunmasını sağlar.</li>
                                    <li>Tıklama oranını (CTR) doğrudan artırır.</li>
                                </ul>
                                <h3 className="text-heading-5 mb-3 dark:text-white">İdeal Uzunluklar</h3>
                                <p>
                                    <strong>Meta Başlık:</strong> 50-60 karakter arası.<br />
                                    <strong>Meta Açıklama:</strong> 120-160 karakter arası.
                                </p>
                            </article>
                        </RevealAnimation>
                    </div>

                </div>

            </div>
        </main>
    );
};

export default SeoKarakterSayaciPage;
