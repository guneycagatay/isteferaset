'use client';

import { slugifyTr } from '@/utils/slugifyTr';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useState, useEffect } from 'react';

const UrlSlugOlusturucuPage = () => {
    const [text, setText] = useState('');
    const [slug, setSlug] = useState('');

    const createSlug = (str: string) => slugifyTr(str);

    useEffect(() => {
        setSlug(createSlug(text));
    }, [text]);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(slug);
        alert('Slug kopyalandı!');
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
                                URL Slug Oluşturucu
                            </h1>
                            <p className="text-lg text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                Sayfa başlıklarınızı saniyeler içinde özel karakter içermeyen SEO dostu linklere çevirin.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Calculator Area (Glassmorphism Form) */}
                    <div className="lg:col-span-12">
                        <RevealAnimation direction="up" delay={0.2}>
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
                                <h3 className="text-2xl font-bold dark:text-white mb-6">Slug Oluştur</h3>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/70 dark:text-white/60 mb-2 ml-1">Sayfa Başlığı</label>
                                        <input
                                            type="text"
                                            value={text}
                                            onChange={(e) => setText(e.target.value)}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/10 dark:border-white/10 rounded-xl p-4 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all placeholder:text-secondary/30 dark:placeholder:text-white/20"
                                            placeholder="Örn: En İyi 10 SEO Aracı ve Kullanım Rehberi"
                                        />
                                    </div>

                                    <div className="p-6 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-2xl border border-cyan-500/20 relative group">
                                        <label className="block text-xs text-secondary/60 dark:text-white/60 uppercase tracking-widest mb-2 font-bold">SEO Dostu URL (Slug)</label>
                                        <div className="flex items-center justify-between gap-4">
                                            <span className="text-xl font-mono text-cyan-500 break-all">
                                                {slug || 'url-slug-bekleniyor...'}
                                            </span>
                                            {slug && (
                                                <button
                                                    onClick={copyToClipboard}
                                                    className="p-2 hover:bg-cyan-500/10 rounded-lg transition-colors text-cyan-500"
                                                    title="Kopyala"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375a1.125 1.125 0 0 1-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
                                                    </svg>
                                                </button>
                                            )}
                                        </div>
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

export default UrlSlugOlusturucuPage;
