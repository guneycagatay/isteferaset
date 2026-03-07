import RevealAnimation from '@/components/animation/RevealAnimation';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import SeoReportForm from '@/components/forms/SeoReportForm';
import SeoReferences from '@/components/forms/SeoReferences';

export const metadata: Metadata = {
    ...defaultMetadata,
    title: 'İstanbul SEO Ajansı ve İstanbul SEO Uzmanı - TanıtımX',
    description: 'İstanbul SEO Uzmanı ile Google ilk sayfada çıkarak müşteri mıknatısı olmanın konforunu yaşayın. İstanbul SEO Ajansı..',
};

const IstanbulSeoPage = () => {
    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[150px] pb-[100px]">
            <div className="main-container">

                {/* Header Section */}
                <RevealAnimation delay={0.1} direction="up" offset={30}>
                    <div className="text-center mb-16 max-w-4xl mx-auto">
                        <h1 className="text-heading-2 md:text-heading-1 font-semibold dark:text-white mb-6">
                            İstanbul SEO Ajansı
                        </h1>
                        <p className="text-lg md:text-xl leading-relaxed text-secondary/70 dark:text-white/70">
                            İstanbul SEO ajansı olarak faaliyet gösteren TanıtımX, dijital varlığını ön plana çıkarmak isteyenlerin doğru adresidir. Arama motoru optimizasyonunu bir yapboz olarak değerlendiren ajansımız, bu yapbozun tüm parçalarını kusursuz bir şekilde tamamlar.
                        </p>
                    </div>
                </RevealAnimation>

                {/* Main Hero & Content Grid (Like Felsefemiz / Web Tasarım Hero) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
                    {/* Left Big Picture Card */}
                    <div className="md:col-span-8 flex flex-col h-full">
                        <RevealAnimation delay={0.2} direction="up" offset={30} className="h-full">
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 md:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] group overflow-hidden relative">

                                {/* Image Placeholder */}
                                <div className="w-full aspect-video bg-secondary/5 dark:bg-white/5 rounded-[24px] mb-8 flex flex-col items-center justify-center text-secondary/40 dark:text-white/40 border-2 border-dashed border-secondary/20 dark:border-white/20 transition-all duration-300 group-hover:border-secondary/40 dark:group-hover:border-white/40 group-hover:bg-secondary/10 dark:group-hover:bg-white/10">
                                    <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span className="font-medium text-lg text-center px-4">📸 Görsel Alanı <br /> <span className="text-sm font-normal opacity-75">Örn: Yükselen SEO Grafiği veya Analiz Ekranı</span></span>
                                </div>

                                <h3 className="text-heading-4 mb-4 dark:text-white">SEO Hizmeti Nedir ?</h3>
                                <p className="text-lg leading-relaxed text-secondary/80 dark:text-white/80 mb-6">
                                    Web sitelerinin kullanıcılara ve arama motorlarına yönelik en iyi şekilde düzenlenmesi, ardından istenen anahtar kelimelerde çeşitli yöntemlerle sıralamalarının yükseltilmesine SEO denir. Bu işlemler sitenin dijital âlemde seçkin bir konuma gelmesini sağlar.
                                </p>
                                <p className="text-lg leading-relaxed text-secondary/80 dark:text-white/80">
                                    Sayfaları ve içerikleri ziyaretçi odaklı hâle getirerek hedef kitlenizi genişletir. Şüphesiz ki web siteniz, 7/24 açık online mağazanızdır. Dolayısıyla projenizin görünürlüğünü artırmaya, daha fazla kişinin sizden haberdar olmasını sağlamaya ihtiyacınız vardır.
                                </p>
                            </div>
                        </RevealAnimation>
                    </div>

                    {/* Right Info Cards */}
                    <div className="md:col-span-4 flex flex-col gap-8 h-full">
                        <RevealAnimation delay={0.3} direction="up" offset={30} className="flex-1">
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)]">
                                <h3 className="text-heading-5 mb-4 dark:text-white">Kurumsal SEO Danışmanlığı</h3>
                                <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-base">
                                    Küçük ölçekli işletmelerden prestijli markalara varıncaya dek zengin bir müşteri portföyüne sahip olan TanıtımX, sitenizi detaylı bir biçimde analiz ederek sizin için en doğru ve kapsamlı yol haritasını çıkarır.
                                </p>
                            </div>
                        </RevealAnimation>

                        <RevealAnimation delay={0.4} direction="up" offset={30} className="flex-1">
                            <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 h-full rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)]">
                                <h3 className="text-heading-5 mb-4 dark:text-white">Hata Tespiti & Gelişim</h3>
                                <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-base">
                                    İnternet sitenizde yer alan hataları tespit edip bunların nasıl düzeltilmesi gerektiğini ayrıntılı olarak açıklar. Geliştirilmesi gereken yönleri saptayarak izlemeniz gereken aşamaları listeler.
                                </p>
                            </div>
                        </RevealAnimation>
                    </div>
                </div>

                <SeoReportForm />

                {/* References / Success Stories */}
                <SeoReferences />

                {/* STEPS Section - Redesigned Premium Layout */}
                <RevealAnimation delay={0.2}>
                    <div className="text-center mb-16">
                        <span className="badge badge-[#000080] mb-4 inline-block px-4 py-1.5 rounded-full bg-[#000080]/10 text-[#000080] dark:bg-[#000080]/20 dark:text-white font-medium text-sm">Doğru Tespit, Kesin Başarı</span>
                        <h2 className="text-heading-3 font-semibold dark:text-white mb-6">SEO'da Başarı; <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#000080] to-cyan-500 dark:from-cyan-400 dark:to-white">Doğru Tespitle Başlar</span></h2>
                        <p className="text-secondary/70 dark:text-white/70 max-w-3xl mx-auto text-lg leading-relaxed">
                            İstanbul SEO Ajansı olan TanıtımX, adımları ve süreci doğru yöneterek başarılı bir sonuç için üstün çaba gösterir. Benzersiz ve fark yaratan sonuçlar için tüm adımlar dikkatli hazırlanmalıdır.
                        </p>
                    </div>
                </RevealAnimation>

                <div className="max-w-5xl mx-auto space-y-6 mb-24 relative">
                    {/* Connecting Vertical Line */}
                    <div className="absolute left-[39px] md:left-[67px] top-10 bottom-10 w-[2px] bg-gradient-to-b from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 hidden sm:block"></div>

                    {[
                        { step: 1, desc: 'Sitemin tasarımı, yazılım altyapısı, tüm sayfaları ve İçerikli SEO uyumlu mu?' },
                        { step: 2, desc: 'Şu an tam olarak neredeyim? Bu zamana kadar yaptırdığım çalışmaların, yatırımlarımın karşılığını ne kadar alabildim? Kayıplarımı telâfi ederek online ortamda rekabet gücümü artırmak için neler yapmalıyım?' },
                        { step: 3, desc: '"İndex alamıyorum", "hitlerim düştü", ‘yazılarım tıklanmıyor’, ‘hemen çıkma oranım yüksek’, ‘sıralamalarda geriye düştüm’… Buna benzer şikâyetlerin sebepleri neler? Bunları nasıl ortadan kaldırabiliriz?' },
                        { step: 4, desc: 'Anti-SEO saldırılarına karşı nasıl korunurum? Buna maruz kaldığımda bu durumdan nasıl kurtulabilirim?' },
                        { step: 5, desc: 'Hangi noktalarda rakiplerimden gerideyim?' },
                    ].map((item, idx) => (
                        <RevealAnimation key={item.step} delay={0.2 + (idx * 0.1)} direction="up" offset={30} className="relative z-10 w-full">
                            <div className="group relative bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-3xl border border-white/60 dark:border-white/10 rounded-[32px] p-6 md:p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] overflow-hidden flex flex-col sm:flex-row gap-6 md:gap-10 items-start sm:items-center">

                                {/* Background Glow */}
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-[#000080]/5 dark:to-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-xl"></div>

                                {/* Watermark Number */}
                                <div className="absolute -right-6 -bottom-12 text-[160px] md:text-[200px] font-black text-secondary/[0.03] dark:text-white/[0.02] pointer-events-none select-none transition-transform duration-700 group-hover:scale-110 group-hover:-translate-x-4">
                                    0{item.step}
                                </div>

                                {/* Step Icon */}
                                <div className="flex-shrink-0 relative z-10">
                                    <div className="absolute inset-0 bg-cyan-400/20 dark:bg-cyan-500/30 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl md:rounded-3xl bg-gradient-to-br from-white to-cyan-50 dark:from-background-6 dark:to-black border border-white/80 dark:border-white/10 shadow-[0_8px_16px_rgba(0,191,255,0.1)] flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-[#000080]/5 to-cyan-500/10"></div>
                                        <span className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#000080] to-cyan-500 dark:from-cyan-300 dark:to-cyan-600">
                                            {item.step}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 relative z-10">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="h-px w-8 bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
                                        <span className="text-sm font-bold tracking-widest uppercase text-cyan-600 dark:text-cyan-400">
                                            Adım {item.step}
                                        </span>
                                    </div>
                                    <p className="text-lg md:text-xl font-medium text-secondary/90 dark:text-white/90 leading-relaxed group-hover:text-black dark:group-hover:text-white transition-colors duration-300">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        </RevealAnimation>
                    ))}
                </div>

                {/* Checklist Requirements (Wide Box Layout - Like Web Tasarım Checklist) */}
                <RevealAnimation delay={0.2} direction="up" offset={30}>
                    <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-14 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-heading-3 font-semibold dark:text-white mb-4">SEO Hizmeti Neleri İçerir?</h2>
                            <p className="text-secondary/60 dark:text-white/60">Bir ilaç herkese iyi gelmediği gibi, her SEO yöntemi de tüm sitelerde aynı sonucu vermez.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                            {[
                                { title: 'Dahili Optimizasyon', text: 'Mevcut içeriklerin düzenlenmesi ve site içi link inşası.' },
                                { title: 'Teknik Altyapı', text: 'Tasarım, yazılım iyileştirmeleri ve teknik gerekliliklerin yerine getirilmesi (Robots.txt, Sitemap vb.).' },
                                { title: 'İçerik Stratejisi', text: 'Yeni içeriklerin üretilmesi ve tanıtım yazıları.' },
                                { title: 'Dış Optimizasyon', text: 'Otoriter sitelerden kaliteli backlinkler, imleme, paravan blog ve sosyal medya çalışmaları.' }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-5 group">
                                    <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 transition-transform duration-300 group-hover:scale-110 group-hover:bg-cyan-500/20 dark:group-hover:bg-cyan-500/30">
                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="text-heading-6 mb-2 dark:text-white font-semibold">{item.title}</h4>
                                        <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-[15px]">{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </RevealAnimation>

                {/* Long Form Info Grid (Mirroring Felsefemiz stacked approach) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
                    <RevealAnimation delay={0.2} direction="up" offset={30} className="h-full">
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 h-full">
                            <h2 className="text-heading-3 mb-6 font-semibold dark:text-white">İstanbul Bölgesinde SEO Hizmeti Neden Önemli?</h2>
                            <div className="space-y-6 text-lg text-secondary/80 dark:text-white/80 leading-relaxed">
                                <p>Ülkemizin en yoğun nüfuslu şehri İstanbul, her sektörün son derece geliştiği ve kıyasıya rekabetin hâkim olduğu bir yerdir. Böyle kalabalık bir bölgede faaliyet göstermekte olan firmaların işi oldukça zordur.</p>
                                <p>Megakent İstanbul’daki işletmenizin arama sonuçlarında iyi bir konuma gelmesi, satışlarınızın ve kârlılık oranınızın artması açısından hayati öneme sahiptir. Reklam yoluyla da isminizi duyurmanız mümkündür fakat sürekli reklam için harcama yapmak bir noktadan sonra bütçenizi yoracaktır.</p>
                                <p>Halbuki SEO hizmetinde doğru kişilere, doğal yollarla ulaşırsınız. Üstelik bu hizmet, reklam yayınlamaya göre daha az bütçe gerektirir fakat sonuçları daha etkili ve süreklidir.</p>
                                <p className="font-semibold text-cyan-600 dark:text-cyan-400">Siz de bu mücadelede kazanan taraf olmak istiyorsanız TanıtımX Ajans’a güvenebilir, farkımızı deneyimleyebilirsiniz.</p>
                            </div>
                        </div>
                    </RevealAnimation>

                    <RevealAnimation delay={0.3} direction="up" offset={30} className="h-full">
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 h-full">
                            <h2 className="text-heading-3 mb-6 font-semibold dark:text-white">Neden TanıtımX?</h2>
                            <div className="space-y-6 text-lg text-secondary/80 dark:text-white/80 leading-relaxed mb-8">
                                <p>Şu bir gerçek ki, herkes 1. Sayfada olmayı ister. Ancak bunlardan çoğu orada olmayı hak etmez. İşte TanıtımX; önce sitenizi ilk sayfaya lâyık güzelliğe kavuşturur, daha sonra onu hak ettiği konuma getirmek için gereken çalışmaları titizlikle uygular.</p>
                                <p>Türkiye’nin, hatta dünyanın farklı noktalarından birçok firma ile çalışır. Merkezimizin İstanbul’da bulunması, uzak olsanız da hizmetlerimizden yararlanamayacağınız anlamına gelmez.</p>
                            </div>
                            <ul className="space-y-4">
                                <li className="flex gap-4">
                                    <div className="mt-1 w-6 h-6 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-600 dark:text-cyan-400 text-xs text-bold">✓</div>
                                    <span className="text-secondary/80 dark:text-white/80">Emeğinize sizin gibi kıymet verir, hedeflerinizi önemseriz.</span>
                                </li>
                                <li className="flex gap-4">
                                    <div className="mt-1 w-6 h-6 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-600 dark:text-cyan-400 text-xs text-bold">✓</div>
                                    <span className="text-secondary/80 dark:text-white/80">Her işlemi şeffaf bir şekilde size raporlarız.</span>
                                </li>
                                <li className="flex gap-4">
                                    <div className="mt-1 w-6 h-6 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-600 dark:text-cyan-400 text-xs text-bold">✓</div>
                                    <span className="text-secondary/80 dark:text-white/80">Gerçek dışı vaadlerde bulunmaz, dürüstlüğü ilke ediniriz.</span>
                                </li>
                            </ul>
                        </div>
                    </RevealAnimation>
                </div>

                {/* Big Info Block */}
                <RevealAnimation delay={0.2} direction="up" offset={30}>
                    <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-14 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] mb-24">
                        <h2 className="text-heading-3 mb-6 font-semibold dark:text-white">İstanbul SEO Uzmanı Görevleri ve Detaylar</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-6 text-lg text-secondary/80 dark:text-white/80 leading-relaxed">
                                <p>Bünyemizde ulusal ve uluslararası sertifikalara sahip, yetkin ve deneyimli İstanbul SEO uzmanı olarak görev yapan dinamik bir ekibimiz mevcuttur. Ekip ruhu ile hareket eden profesyonel uzmanlarımız, her müşterimizin sitesini kendi sitesi kadar değerli görerek benimser ve işine özenle sahip çıkar.</p>
                                <p>SEO uzmanı olarak görev alan kişiler arama motorlarını kapsayan tüm web sitelerin üzerinde gereken iyileştirme ve geliştirme çalışmaları yaparak hizmet vermektedirler.</p>
                                <p>Sürekli yenilenen ve güncellenen arama motoru optimizasyonlarının algoritmaları SEO uzmanları tarafından sürekli takip edilmektedirler. Bu sayede SEO ajansı güncel algoritmayı uyumlu içerik üretimi yaparak rakip sitelerin gerisinde kalmanın önüne geçilmiş olur.</p>
                            </div>
                            <div className="space-y-6 text-lg text-secondary/80 dark:text-white/80 leading-relaxed">
                                <p>Farklı büyüklükte ve farklı yönde hizmet veren firmalara hitap eden İstanbul SEO hizmeti sayesinde pazarlama ve sürdürülebilirlik adına doğru adımlar atılmış olur. Kaliteli, güvenilir ve doğru çalışmalar yapan SEO ajansları sayesinde kalıcı ve sürekli ziyaretçi sayısı kazandırılır.</p>
                                <p>SEO uzmanları tarafından oluşturulan süreç raporları, işlemler, sunumlar ve tepkimeler sayesinde sitenizin üst sıralara yükselmesi sağlayabilir ve hedeflerinize ulaşmanın gururunu yaşayabilirsiniz.</p>
                                <ul className="mt-4 space-y-2">
                                    <li className="flex gap-2 items-center"><span className="text-cyan-600 dark:text-cyan-400 font-bold">•</span> Site ve rakip analizleri</li>
                                    <li className="flex gap-2 items-center"><span className="text-cyan-600 dark:text-cyan-400 font-bold">•</span> Stratejik planlama</li>
                                    <li className="flex gap-2 items-center"><span className="text-cyan-600 dark:text-cyan-400 font-bold">•</span> Dönüşüm optimizasyonları</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </RevealAnimation>

                {/* Local SEO Block */}
                <RevealAnimation delay={0.3} direction="up" offset={30}>
                    <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-14 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] mb-12">
                        <h2 className="text-heading-3 mb-6 font-semibold dark:text-white">Yerel SEO</h2>
                        <p className="text-lg text-secondary/80 dark:text-white/80 leading-relaxed mb-8">
                            Yerel SEO aslında bir sihirdir. Mesela "Fatih çilingir" ya da "Fatih İngilizce Kursu" gibi kelimeler azımsanmayacak kadar potansiyel müşteriyi web sitenize çekecek ve bununla birlikte rekabet daha düşük olduğu için hızlıca sıralama alabileceksiniz.
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            {[
                                'Etkili İç SEO',
                                'Kaliteli Backlink',
                                'Doğru Reklam',
                                'TanıtımX Etkisi'
                            ].map((item, i) => (
                                <div key={i} className="bg-secondary/5 dark:bg-white/5 p-4 rounded-xl border border-secondary/10 dark:border-white/10 flex items-center justify-center text-center font-medium shadow-sm">
                                    {item}
                                </div>
                            ))}
                        </div>

                        <ul className="space-y-4 text-lg text-secondary/80 dark:text-white/80 leading-relaxed">
                            <li className="flex gap-3">
                                <span className="text-cyan-600 dark:text-cyan-400 font-bold">✓</span>
                                <span>Rekabet, ana anahtar kelimelere göre daha düşüktür. Bu sayede potansiyel müşterilerin ilgisini çekebilirsiniz.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-cyan-600 dark:text-cyan-400 font-bold">✓</span>
                                <span>Herkes istediğini en kısa sürede almak ister. Doğru Yerel SEO ile kullanıcıya güven verebilirsiniz.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-cyan-600 dark:text-cyan-400 font-bold">✓</span>
                                <span>SEO’ya ayırmanız gereken bütçeden çok daha makul tutarlarla bir adım önde olacaksınız.</span>
                            </li>
                        </ul>
                    </div>
                </RevealAnimation>

            </div>
        </main>
    );
};

export default IstanbulSeoPage;
