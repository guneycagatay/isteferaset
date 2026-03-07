'use client';

import RevealAnimation from '../animation/RevealAnimation';

const references = [
    {
        domain: 'tanitimx.com',
        metrics: [
            { keyword: 'İstanbul seo uzmanı', before: '∞', after: '1. Sıra' },
            { keyword: 'İstanbul seo', before: '∞', after: '3. Sıra' },
            { keyword: 'İstanbul seo ajansı', before: '∞', after: '3. Sıra' },
        ]
    },
    {
        domain: 'Karma*****.com',
        metrics: [
            { keyword: 'Toptan Sera Domates', before: "İlk 100'de Yok", after: '1. Sıra' },
            { keyword: 'Toptan Kivi Fiyatları', before: "İlk 100'de Yok", after: '6. Sıra' },
            { keyword: 'Toptan Vişne Fiyatları', before: "İlk 100'de Yok", after: '6. Sıra' },
        ]
    },
    {
        domain: 'Kanad***********.com',
        metrics: [
            { keyword: 'Kanada Dil Okulları', before: '32 Sıra', after: '1. Sıra' },
            { keyword: 'Kanada Göçmenlik', before: '17. Sıra', after: '1. Sıra' },
            { keyword: 'Kanada Yüksek Lisans', before: '39 Sıra', after: '6. Sıra' },
        ]
    },
    {
        domain: 'Kanada*************.com',
        metrics: [
            { keyword: 'Kanada Vizesi', before: '56 Sıra', after: '1. Sıra' },
            { keyword: 'Kanada Turist Vizesi', before: '45. Sıra', after: '1. Sıra' },
            { keyword: 'Kanada Öğrenci Vizesi', before: '14 Sıra', after: '1. Sıra' },
        ]
    }
];

export default function SeoReferences() {
    return (
        <section className="mb-24 relative z-10 w-full">
            <RevealAnimation delay={0.2}>
                <div className="text-center mb-12">
                    <span className="badge badge-[#000080] mb-4 inline-block px-4 py-1.5 rounded-full bg-[#000080]/10 text-[#000080] dark:bg-[#000080]/20 dark:text-[#000080] font-medium text-sm">Başarı Hikayelerimiz</span>
                    <h2 className="text-heading-3 font-semibold dark:text-white mb-4">Referanslarımız</h2>
                    <p className="text-secondary/70 dark:text-white/70 max-w-3xl mx-auto text-lg leading-relaxed">
                        Müşteri gizliliği ve sözleşmelerimiz gereğince alan adları bu şekilde listelenmiştir. Hazırlandığı tarih itibari ile sıralamalarda +2 ya da -2 sıra gibi değişiklikler gözlemlenebilir.
                    </p>
                </div>
            </RevealAnimation>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {references.map((ref, idx) => (
                    <RevealAnimation key={idx} delay={0.2 + (idx * 0.1)} direction="up" offset={30} className="h-full">
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] flex flex-col h-full">

                            {/* Domain Header */}
                            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-secondary/10 dark:border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-[#000080]/10 dark:bg-[#000080]/20 flex items-center justify-center text-[#000080] dark:text-white font-bold">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold dark:text-white tracking-wide">{ref.domain}</h3>
                                    <span className="text-xs text-secondary/50 dark:text-white/50 font-medium uppercase tracking-wider">Proje Alan Adı</span>
                                </div>
                            </div>

                            {/* Metrics Columns Header */}
                            <div className="flex justify-between text-xs font-semibold text-secondary/50 dark:text-white/50 uppercase tracking-wider mb-4 px-2">
                                <span className="flex-1">Anahtar Kelime</span>
                                <div className="flex gap-4 w-1/2 justify-end text-right">
                                    <span className="w-24 border-b border-secondary/20 dark:border-white/20 pb-1">Öncesi</span>
                                    <span className="w-24 border-b border-[#000080]/50 pb-1 text-[#000080] dark:text-white">Sonrası</span>
                                </div>
                            </div>

                            {/* Metrics List */}
                            <div className="space-y-4 flex-1">
                                {ref.metrics.map((metric, mIdx) => (
                                    <div key={mIdx} className="flex justify-between items-center bg-white/40 dark:bg-black/20 p-4 rounded-2xl border border-secondary/5 dark:border-white/5">
                                        <span className="font-medium text-secondary/90 dark:text-white/90 flex-1 pr-4">{metric.keyword}</span>
                                        <div className="flex gap-4 w-1/2 justify-end items-center text-sm">
                                            <span className="w-24 text-right text-secondary/60 dark:text-white/60 line-through decoration-red-500/30">{metric.before}</span>

                                            {/* Arrow Icon */}
                                            <svg className="w-4 h-4 text-[#000080] dark:text-white flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>

                                            <span className="w-24 text-right font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 py-1 px-2 rounded-lg">{metric.after}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 pt-4 text-center border-t border-secondary/10 dark:border-white/10">
                                <span className="text-sm font-medium text-secondary/50 dark:text-white/50 hover:text-[#000080] dark:hover:text-white transition-colors cursor-default">
                                    Ve daha niceleri...
                                </span>
                            </div>

                        </div>
                    </RevealAnimation>
                ))}
            </div>
        </section>
    );
}
