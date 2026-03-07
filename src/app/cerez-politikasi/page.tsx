import RevealAnimation from '@/components/animation/RevealAnimation';

const CookiePolicy = () => {
    return (
        <main className="min-h-screen bg-transparent">
            <section className="pt-32 pb-20">
                <div className="main-container max-w-4xl px-5">
                    <RevealAnimation delay={0.1}>
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 p-8 md:p-12 rounded-[32px] shadow-xl">
                            <h1 className="text-heading-3 md:text-heading-2 font-bold mb-8 dark:text-white">Çerez (Cookie) Politikası</h1>
                            <div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-secondary/70 dark:text-white/70">
                                <h2 className="text-xl font-bold dark:text-white pt-4">Çerez Nedir?</h2>
                                <p>Çerezler (cookies), web siteleri tarafından kullanıcıların cihazlarına kaydedilen küçük veri dosyalarıdır. Bu dosyalar sayesinde web sitesi kullanıcı deneyimi geliştirilebilir ve site performansı analiz edilebilir.</p>

                                <h2 className="text-xl font-bold dark:text-white pt-4">Hangi Çerezleri Kullanıyoruz?</h2>
                                <p>Web sitemizde aşağıdaki çerez türleri kullanılabilmektedir:</p>
                                <ul className="list-disc pl-6 space-y-4">
                                    <li>
                                        <strong>Zorunlu Çerezler:</strong> Web sitesinin temel işlevlerini yerine getirebilmesi için gereklidir (güvenlik, oturum yönetimi, site altyapısı).
                                    </li>
                                    <li>
                                        <strong>Analitik Çerezler:</strong> Web sitesinin nasıl kullanıldığını analiz etmek amacıyla kullanılır (ziyaretçi sayısı, sayfa görüntüleme, kullanıcı davranışları).
                                    </li>
                                    <li>
                                        <strong>Performans Çerezleri:</strong> Web sitesinin performansını ölçmek ve geliştirmek için kullanılır.
                                    </li>
                                    <li>
                                        <strong>Reklam ve Pazarlama Çerezleri:</strong> Kullanıcıların ilgi alanlarına uygun reklamların gösterilmesine yardımcı olur.
                                    </li>
                                </ul>

                                <h2 className="text-xl font-bold dark:text-white pt-4">Çerezler Nasıl Kontrol Edilir?</h2>
                                <p>Kullanıcılar çerezleri istedikleri zaman tarayıcı ayarlarından kontrol edebilir veya silebilir. Google Chrome, Safari, Mozilla Firefox ve Microsoft Edge gibi tarayıcıların ayarlarından çerezleri devre dışı bırakabilirsiniz. Ancak bazı çerezlerin devre dışı bırakılması web sitesinin bazı özelliklerinin düzgün çalışmamasına neden olabilir.</p>

                                <h2 className="text-xl font-bold dark:text-white pt-4">Çerez Politikası Değişiklikleri</h2>
                                <p>TanıtımX Dijital, gerekli gördüğü durumlarda bu çerez politikasını güncelleme hakkını saklı tutar. Güncel politika web sitesi üzerinden yayınlandığı tarihte yürürlüğe girer.</p>

                                <h2 className="text-xl font-bold dark:text-white pt-4">İletişim</h2>
                                <p>Çerez politikası hakkında sorularınız için bizimle iletişime geçebilirsiniz.</p>
                                <p><strong>E-posta:</strong> iletisim@tanitimx.com</p>
                                <p>Başvurularınız en geç 30 gün içerisinde değerlendirilerek tarafınıza dönüş yapılacaktır.</p>
                            </div>
                        </div>
                    </RevealAnimation>
                </div>
            </section>
        </main>
    );
};

export default CookiePolicy;
