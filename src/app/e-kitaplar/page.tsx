'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { Metadata } from 'next';

// Since this is a client component, we export metadata from a separate layout if needed,
// but for simplicity in this project structure, we'll keep it clean.

const EKitaplarPage = () => {
    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[180px] pb-[100px] flex items-center justify-center">
            <div className="main-container flex justify-center">

                <RevealAnimation delay={0.1} direction="up" offset={30}>
                    <div className="max-w-3xl w-full">
                        {/* Glassmorphism Hero Card */}
                        <div className="bg-gradient-to-br from-white/60 to-white/20 dark:from-background-6/60 dark:to-background-6/20 backdrop-blur-3xl border border-white/40 dark:border-white/5 rounded-[40px] p-10 md:p-20 shadow-[0_20px_64px_-12px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_64px_-12px_rgba(0,0,0,0.3)] text-center relative overflow-hidden group">

                            {/* Subtle background glow */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-500/10 blur-[100px] pointer-events-none group-hover:bg-cyan-500/20 transition-colors duration-700"></div>

                            <div className="relative z-10">
                                <span className="badge badge-cyan mb-8 inline-block uppercase tracking-[0.2em] text-[10px] font-bold">E-Kitap Serisi</span>

                                <h1 className="text-heading-2 md:text-heading-1 font-bold dark:text-white mb-6 tracking-tight leading-tight">
                                    Emek İle Hazırlanıyor
                                </h1>

                                <div className="h-1 w-20 bg-cyan-500 mx-auto rounded-full mb-8 opacity-40"></div>

                                <p className="text-xl md:text-2xl text-secondary dark:text-white leading-relaxed mb-8 font-medium">
                                    Çok yakında e-kitabımız yayında olacaktır.
                                </p>

                                <div className="inline-block px-6 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 italic">
                                    <p className="text-secondary/60 dark:text-white/60 text-lg">
                                        "Minimum yapay zeka ile hazırlanan tecrübeye dayalı deneyimler"
                                    </p>
                                </div>

                                {/* Decorative element */}
                                <div className="mt-16 flex justify-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-cyan-500/30"></div>
                                    <div className="w-2 h-2 rounded-full bg-cyan-500/60 transition-all duration-500 group-hover:scale-150"></div>
                                    <div className="w-2 h-2 rounded-full bg-cyan-500/30"></div>
                                </div>
                            </div>
                        </div>

                        {/* Back button or Newsletter (Optional) */}
                        <div className="text-center mt-12">
                            <RevealAnimation delay={0.4} direction="up">
                                <p className="text-secondary/40 dark:text-white/40 text-sm">
                                    TanıtımX Akademisi gururla sunar.
                                </p>
                            </RevealAnimation>
                        </div>
                    </div>
                </RevealAnimation>

            </div>
        </main>
    );
};

export default EKitaplarPage;
