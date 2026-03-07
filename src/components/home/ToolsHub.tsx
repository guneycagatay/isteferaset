import Link from 'next/link';
import RevealAnimation from '@/components/animation/RevealAnimation';

const featuredTools = [
    {
        id: 'kdv-hesaplama',
        title: 'KDV Hesaplama',
        description: 'KDV ekle, KDV çıkar veya sadece vergi tutarını hesapla.',
        href: '/kdv-hesaplama',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
            </svg>
        ),
    },
    {
        id: 'roas-hesaplama',
        title: 'ROAS Hesaplama',
        description: 'Reklam harcamanızın getirisini hızlıca ölçerek kampanya sağlığını analiz edin.',
        href: '/roas-hesaplama',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
            </svg>
        ),
    },
    {
        id: 'kar-marji-hesaplama',
        title: 'Kar Marjı Hesaplama',
        description: 'Net satış gelirlerinizden elde ettiğiniz brüt ve net kar marjını hesaplayın.',
        href: '/kar-marji-hesaplama',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
        ),
    },
    {
        id: 'cpa-hesaplama',
        title: 'CPA Hesaplama',
        description: 'Her yeni müşteri kazanımı için harcadığınız ortalama reklam maliyetini ölçün.',
        href: '/cpa-hesaplama',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
        ),
    },
    {
        id: 'seo-trafik-degeri-hesaplama',
        title: 'SEO Trafik Değeri',
        description: 'SEO çalışmalarınızın yarattığı organik trafiğin parasal karşılığını hesaplayın.',
        href: '/seo-trafik-degeri-hesaplama',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
        ),
    },
    {
        id: 'e-ticaret-kar-marji-hesaplama',
        title: 'E-Ticaret Kar Marjı',
        description: 'Ürün satışlarınızdan elde edeceğiniz net karı ve yüzdeliğini hesaplayın.',
        href: '/e-ticaret-kar-marji-hesaplama',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
        ),
    },
];

const ToolsHub = () => {
    return (
        <section className="py-[80px] md:py-[100px] lg:py-[130px] bg-background-3 dark:bg-background-7 relative overflow-hidden" aria-label="Hesaplama Araçları">
            {/* Background blobs */}
            <div className="absolute inset-0 pointer-events-none -z-10">
                <div className="absolute top-[-100px] right-[-50px] w-[500px] h-[500px] bg-cyan-500/10 blur-[130px] rounded-full" />
                <div className="absolute bottom-[-100px] left-[-50px] w-[600px] h-[600px] bg-blue-600/10 blur-[140px] rounded-full" />
            </div>

            <div className="main-container">
                {/* Heading */}
                <div className="text-center mb-14">
                    <RevealAnimation direction="up" delay={0.1}>
                        <div>
                            <span className="badge badge-cyan mb-4 inline-block uppercase tracking-[0.2em] text-[10px] font-bold">
                                Ücretsiz Araçlar
                            </span>
                            <h2 className="text-heading-3 md:text-heading-2 font-bold dark:text-white mt-4 mb-5">
                                Dijital Pazarlama<br className="hidden md:block" /> Hesaplama Araçları
                            </h2>
                            <p className="text-lg text-secondary/70 dark:text-white/60 max-w-2xl mx-auto">
                                30&apos;dan fazla ücretsiz araçla reklam, SEO, e-ticaret ve finans hesaplamalarınızı saniyeler içinde yapın.
                            </p>
                        </div>
                    </RevealAnimation>
                </div>

                {/* Tool Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
                    {featuredTools.map((tool, index) => (
                        <RevealAnimation key={tool.id} direction="up" delay={0.1 + index * 0.08}>
                            <Link href={tool.href} className="group block h-full">
                                <div className="h-full bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/60 dark:border-white/10 rounded-[24px] p-6 hover:border-cyan-500/40 hover:shadow-[0_8px_32px_rgba(6,182,212,0.12)] transition-all duration-300 hover:-translate-y-1">
                                    <div className="w-12 h-12 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-500 mb-5 group-hover:scale-110 transition-transform duration-300">
                                        {tool.icon}
                                    </div>
                                    <h3 className="font-bold text-secondary dark:text-white text-lg mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                                        {tool.title}
                                    </h3>
                                    <p className="text-sm text-secondary/60 dark:text-white/50 leading-relaxed">
                                        {tool.description}
                                    </p>
                                </div>
                            </Link>
                        </RevealAnimation>
                    ))}
                </div>

                {/* CTA */}
                <RevealAnimation direction="up" delay={0.5}>
                    <div className="text-center">
                        <Link
                            href="/hesaplama-araclari"
                            className="btn btn-primary px-10 py-4 text-base font-bold inline-flex items-center gap-2"
                        >
                            Tüm Araçları Gör
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                            </svg>
                        </Link>
                    </div>
                </RevealAnimation>
            </div>
        </section>
    );
};

export default ToolsHub;
