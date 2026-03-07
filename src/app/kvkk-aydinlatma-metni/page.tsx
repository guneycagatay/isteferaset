import RevealAnimation from '@/components/animation/RevealAnimation';

const KVKK = () => {
    return (
        <main className="min-h-screen bg-transparent">
            <section className="pt-32 pb-20">
                <div className="main-container max-w-4xl px-5">
                    <RevealAnimation delay={0.1}>
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-xl border border-white/60 dark:border-white/10 p-8 md:p-12 rounded-[32px] shadow-xl">
                            <h1 className="text-heading-3 md:text-heading-2 font-bold mb-8 dark:text-white">KVKK Aydınlatma Metni</h1>
                            <div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-secondary/70 dark:text-white/70">
                                <p>Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında, kişisel verilerinizin hangi kapsamda işlendiği hakkında sizleri bilgilendirmek amacıyla hazırlanmıştır.</p>
                                <p>Kişisel verileriniz, veri sorumlusu sıfatıyla TanıtımX Dijital tarafından aşağıda açıklanan kapsamda işlenebilmektedir.</p>

                                <h2 className="text-xl font-bold dark:text-white pt-4">İşlenen Kişisel Veriler</h2>
                                <p>Web sitemizi ziyaret ettiğinizde aşağıdaki veriler işlenebilmektedir:</p>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>IP adresi</li>
                                    <li>Kullanıcı aracısı (browser ve cihaz bilgileri)</li>
                                    <li>Site kullanım verileri</li>
                                    <li>Trafik ve ziyaret analiz verileri</li>
                                    <li>Çerez (cookie) verileri</li>
                                </ul>
                                <p>Bu veriler, web sitesi deneyimini geliştirmek ve analiz yapmak amacıyla işlenmektedir.</p>

                                <h2 className="text-xl font-bold dark:text-white pt-4">Kişisel Verilerin Toplanma Yöntemi ve Hukuki Sebebi</h2>
                                <p>Kişisel verileriniz; web sitesi kullanımınız sırasında, çerezler (cookies), analitik sistemler, reklam teknolojileri, arama motoru sağlayıcıları ve teknoloji hizmet sağlayıcıları gibi araçlar üzerinden otomatik veya otomatik olmayan yöntemlerle toplanabilmektedir.</p>
                                <p>Kişisel verileriniz aşağıdaki hukuki sebeplere dayanarak işlenmektedir:</p>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>KVKK Madde 5/2 (f) – Veri sorumlusunun meşru menfaati</li>
                                    <li>Sözleşmenin kurulması veya ifası</li>
                                    <li>Kanuni yükümlülüklerin yerine getirilmesi</li>
                                </ul>

                                <h2 className="text-xl font-bold dark:text-white pt-4">Kişisel Verilerin İşlenme Amaçları</h2>
                                <p>Toplanan kişisel verileriniz aşağıdaki amaçlarla işlenebilir:</p>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>Web sitesinin güvenli ve sağlıklı çalışmasını sağlamak</li>
                                    <li>Web sitesi performansını analiz etmek</li>
                                    <li>Kullanıcı deneyimini geliştirmek</li>
                                    <li>Sunulan hizmetleri iyileştirmek</li>
                                    <li>Teknik sorunları tespit etmek</li>
                                    <li>Yasal yükümlülüklerin yerine getirilmesi</li>
                                    <li>Talep halinde resmi kurumlara bilgi sağlanması</li>
                                </ul>

                                <h2 className="text-xl font-bold dark:text-white pt-4">Kişisel Verilerin Aktarılması</h2>
                                <p>Kişisel verileriniz; analitik ve teknoloji hizmet sağlayıcıları, hosting ve altyapı sağlayıcıları, reklam ve analiz platformları, iş ortakları ve hizmet sağlayıcıları ile kanunen yetkili kamu kurumları ve idari makamlarla paylaşılabilir. Bu aktarım işlemleri sırasında gerekli teknik ve idari güvenlik önlemleri alınmaktadır.</p>

                                <h2 className="text-xl font-bold dark:text-white pt-4">KVKK Kapsamındaki Haklarınız</h2>
                                <p>KVKK Madde 11 kapsamında veri sahipleri aşağıdaki haklara sahiptir:</p>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>Kişisel veri işlenip işlenmediğini öğrenme</li>
                                    <li>İşlenen kişisel verilere ilişkin bilgi talep etme</li>
                                    <li>Verilerin işlenme amacını öğrenme</li>
                                    <li>Verilerin aktarıldığı üçüncü kişileri bilme</li>
                                    <li>Eksik veya yanlış işlenen verilerin düzeltilmesini isteme</li>
                                    <li>Kişisel verilerin silinmesini veya yok edilmesini isteme</li>
                                    <li>Yapılan işlemlerin üçüncü kişilere bildirilmesini isteme</li>
                                    <li>Otomatik sistemlerle yapılan analizlere itiraz etme</li>
                                    <li>Kanuna aykırı veri işleme nedeniyle zarar oluşursa tazminat talep etme</li>
                                </ul>

                                <h2 className="text-xl font-bold dark:text-white pt-4">Başvuru ve İletişim</h2>
                                <p>KVKK kapsamındaki taleplerinizi aşağıdaki iletişim adresi üzerinden iletebilirsiniz.</p>
                                <p><strong>E-posta:</strong> iletisim@tanitimx.com</p>
                            </div>
                        </div>
                    </RevealAnimation>
                </div>
            </section>
        </main>
    );
};

export default KVKK;
