'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import Image from 'next/image';
import { useState } from 'react';

const faqs = [
    {
        q: 'QR menü nasıl yapılır?',
        a: 'QR menü oluşturmak için menünüzü dijital bir dosya haline getirin (PDF veya web sayfası), çevrimiçi paylaşılabilir bir link edinin, ardından bir QR kod oluşturucu ile linki QR koda dönüştürün ve restoranınızda masalara veya duvara yerleştirin.'
    },
    {
        q: 'QR menü nasıl okutulur?',
        a: 'Bir kameraya sahip her telefon ya da tablet aracılığıyla temassız menü okunabilir. Sistemin uzun yıllardır var olmasından dolayı, müşterileriniz asla zorlanmayacaktır.'
    },
    {
        q: 'QR menülerde yıllık ödeme olur mu?',
        a: 'QR menü aslında bir web sitesidir ve sunucu maliyeti vardır. TanıtımX olarak işletme büyüklüğü ve türü ne olursa olsun herkesin erişebileceği bir fiyatlandırmaya sahibiz. Yüksek yenileme bedelleri talep etmiyoruz.'
    },
    {
        q: 'QR menü fiyatlarında farklılığın sebebi nedir?',
        a: 'Rakipler fiyatı artırmak ve paketleri dolu göstermek için kullanmayacağınız birçok özellik ekler. Bizler sadece ihtiyacınız olan özellikleri sunar, bu sayede rekabetçi ve dürüst bir fiyatlandırma sağlarız.'
    },
    {
        q: 'QR Menü Nedir?',
        a: 'QR menünün çalışma prensibini menünün yer aldığı bir web sitesi olarak görebilirsiniz. Doğrudan bir adres yazmak yerine QR\'ın taratılarak bu adrese ulaşılmasını sağlar. Temassız menü özelliği sayesinde restoran, kafe, otel ya da servis hizmeti sunan her işletme için büyük bir avantaj sağlar.'
    },
    {
        q: 'QR Menü Baskısı Alıyor Musunuz?',
        a: 'Genellikle hayır. Fakat dilerseniz işletme türünüze bağlı olarak nasıl bir stand ya da sticker kullanmanız gerektiğini anlatıyor, fiyat/fayda konusunda avantajlı platformlara yönlendiriyoruz. Bazı konum ve mekanlarda sticker hoş durmayacağı için alternatif seçenekler de sunuyoruz.'
    },
];

const advantages = [
    {
        title: 'Hesap Tutarını Yükseltir',
        desc: 'Kişi masaya oturup ilk siparişi verdikten sonra, ikinci ve üçüncü siparişlerde sürekli menü isteme süresinin aksine, QR menüyü tek bir tuşla tarayarak yeni siparişler verebilir.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        )
    },
    {
        title: 'Çapraz Menüler Oluşturabilirsiniz',
        desc: 'Yeni reçeteler ya da menüleri matbu menülere eklemek zor ve maliyetlidir. Fakat QR menü hizmetimiz ile birlikte çok hızlı bir biçimde entegre edebilirsiniz.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        )
    },
    {
        title: 'Paket Serviste x3 Satış',
        desc: 'Magnet ya da benzeri reklam broşürlerine entegre ettiğinizde ister fiyatları güncelleyebilir, isterseniz yeni ürünler ekleyerek sürekli sipariş ağı oluşturabilirsiniz.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
        )
    },
    {
        title: 'Baskı Maliyetleri İle Vedalaşın',
        desc: 'QR menümüz sayesinde hızlı ve kolayca fiyatları güncelleyebilirsiniz. Bu hem zaman maliyeti açısından hem de sipariş vermeyi çok daha pratik hale getirecektir.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
        )
    },
];

export default function QrMenuPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[150px] pb-[100px]">
            <div className="main-container">

                {/* Header Section */}
                <RevealAnimation delay={0.1} direction="up" offset={30}>
                    <div className="text-center mb-16 max-w-4xl mx-auto">
                        <span className="badge badge-cyan mb-6 inline-block">QR Menü Hizmeti</span>
                        <h1 className="text-heading-2 md:text-heading-1 font-semibold dark:text-white mb-6">
                            Stabil & Kullanımı Kolay QR Menü
                        </h1>
                        <p className="text-lg md:text-xl leading-relaxed text-secondary/70 dark:text-white/70">
                            Konu QR menü olduğunda karşınıza oldukça fazla seçenek çıktığını biliyoruz. Fakat fiyatı artırmak ve paketleri daha dolu göstermek için QR menü benzeri birçok ve kullanmayacağınız özelliklere sahip oldukça fazla seçenek sizi bekliyor.
                        </p>
                    </div>
                </RevealAnimation>

                {/* Main Hero & Content Grid - Simplified to 1 Image Area */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
                    {/* Left Side: Single Large Image Card */}
                    <div className="md:col-span-8 flex flex-col h-full">
                        <RevealAnimation delay={0.2} direction="up" offset={30} className="h-full">
                            <div className="bg-gradient-to-br from-white/60 to-white/20 dark:from-background-6/60 dark:to-background-6/20 backdrop-blur-2xl border border-white/40 dark:border-white/5 h-full rounded-[32px] p-4 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03),inset_0_1px_2px_rgba(255,255,255,0.6)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.08)] group overflow-hidden relative min-h-[400px]">
                                <Image
                                    src="/images/qr-menu-1.jpg"
                                    alt="QR Menü Kullanımı"
                                    fill
                                    className="object-cover rounded-[28px]"
                                />
                            </div>
                        </RevealAnimation>
                    </div>

                    {/* Right Side: Quick Features Info */}
                    <div className="md:col-span-4 flex flex-col gap-8 h-full">
                        <RevealAnimation delay={0.3} direction="up" offset={30} className="flex-1">
                            <div className="bg-gradient-to-br from-[#000080]/90 to-[#000080]/70 backdrop-blur-2xl border border-white/10 h-full rounded-[32px] p-8 shadow-[0_12px_32px_-8px_rgba(0,0,128,0.15)] transition-all duration-500 hover:-translate-y-2">
                                <h3 className="text-heading-5 mb-4 text-white font-semibold italic">Ulaşılabiliriz</h3>
                                <p className="text-white/80 leading-relaxed text-base">
                                    QR menü hizmeti işletmenin adeta bel kemiğidir. Müşterileriniz menümüze bakarak sipariş verir. Sunduğumuz hizmet ve maliyetlerimiz bellidir.
                                </p>
                            </div>
                        </RevealAnimation>

                        <RevealAnimation delay={0.4} direction="up" offset={30} className="flex-1">
                            <div className="bg-gradient-to-br from-white/60 to-white/20 dark:from-background-6/60 dark:to-background-6/20 backdrop-blur-2xl border border-white/40 dark:border-white/5 h-full rounded-[32px] p-8 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] transition-all duration-500 hover:-translate-y-2">
                                <h3 className="text-heading-5 mb-4 dark:text-white font-semibold">Kolay Yönetim</h3>
                                <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-base">
                                    Telefondan ya da bilgisayardan saniyeler içerisinde ürün ekleyebilir ya da fiyat güncellemesi yapabilirsiniz. Gereksiz özellikler yoktur.
                                </p>
                            </div>
                        </RevealAnimation>
                    </div>
                </div>

                {/* Second Row: Detailed Features Card - Full Width Style */}
                <RevealAnimation delay={0.2} direction="up" offset={30}>
                    <div className="bg-gradient-to-br from-white/60 to-white/20 dark:from-background-6/60 dark:to-background-6/20 backdrop-blur-2xl border border-white/40 dark:border-white/10 rounded-[32px] p-8 md:p-12 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] mb-24 transition-all duration-500 hover:-translate-y-1">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            <div>
                                <h2 className="text-heading-4 mb-6 dark:text-white font-bold">TanıtımX Size Şunları Sunar:</h2>
                                <ul className="space-y-5">
                                    {[
                                        'İkili sunucu sistemi sayesinde kesinti yaşamazsınız.',
                                        'Gereksiz özellikler yoktur. Kullanımı kolay ve pratiktir.',
                                        'Yıllık yüksek yenileme bedelleri yoktur.',
                                        'Telefondan ya da bilgisayardan saniyeler içerisinde ürün ekleyebilir ya da fiyat güncellemesi yapabilirsiniz.',
                                        'QR menü hizmetimiz sadece QR menü hizmetini içermektedir.',
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-4 group">
                                            <div className="mt-1 w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                                            </div>
                                            <span className="text-secondary/80 dark:text-white/80 leading-snug">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-[#000080]/5 dark:bg-white/5 rounded-3xl p-8 border border-black/[0.02] dark:border-white/5">
                                <h3 className="text-heading-5 mb-6 dark:text-white font-semibold">Stratejimiz</h3>
                                <p className="text-secondary/70 dark:text-white/70 leading-relaxed mb-6">
                                    Uzun süreli çalışmayı çok istiyoruz. Yeni bir müşteri bulmak bizim için yorucu, sizin içinde yeniden güvenebileceğiniz kişileri bulmak vakit kaybıdır. Bu yüzden dolambaçlı yollara girmiyoruz.
                                </p>
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/40 dark:bg-black/10 border border-white/40 dark:border-white/5">
                                    <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-600">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                    </div>
                                    <p className="text-sm font-medium dark:text-white">Kesintisiz 7/24 Teknik Destek</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </RevealAnimation>

                {/* Process Section */}
                <RevealAnimation delay={0.2}>
                    <div className="text-center mb-16">
                        <span className="badge badge-indigo mb-4 inline-block">Kurulum Süreci</span>
                        <h2 className="text-heading-3 font-semibold dark:text-white">QR Kod Menü Kurulumunda Süreç Nasıl İlerler?</h2>
                    </div>
                </RevealAnimation>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                    <RevealAnimation delay={0.2} direction="up" offset={30} className="h-full">
                        <div className="group relative bg-gradient-to-br from-white/60 to-white/20 dark:from-background-6/60 dark:to-background-6/20 backdrop-blur-2xl border border-white/40 dark:border-white/5 rounded-[32px] p-8 md:p-12 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] transition-all duration-500 hover:-translate-y-2 h-full">
                            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-600 mb-8 group-hover:bg-cyan-500/20 transition-colors">
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                            </div>
                            <h3 className="text-heading-5 mb-4 dark:text-white font-semibold">Anahtar Teslim QR Menü</h3>
                            <p className="text-secondary/70 dark:text-white/70 leading-relaxed">Sizin aktaracağınız döküman ve fiyat listesini baz alarak ilk ürün girişlerinizi biz yapıyoruz. Bu sayede sistemi öğrenmek için ekstra vakit kaybetmenize gerek kalmadan çözüm sunuyoruz.</p>
                        </div>
                    </RevealAnimation>

                    <RevealAnimation delay={0.3} direction="up" offset={30} className="h-full">
                        <div className="group relative bg-gradient-to-br from-white/60 to-white/20 dark:from-background-6/60 dark:to-background-6/20 backdrop-blur-2xl border border-white/40 dark:border-white/5 rounded-[32px] p-8 md:p-12 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] transition-all duration-500 hover:-translate-y-2 h-full">
                            <div className="w-16 h-16 rounded-2xl bg-[#000080]/10 flex items-center justify-center text-[#000080] mb-8 group-hover:bg-[#000080]/20 transition-colors">
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            </div>
                            <h3 className="text-heading-5 mb-4 dark:text-white font-semibold">Bire Bir Eğitim Veriyoruz</h3>
                            <p className="text-secondary/70 dark:text-white/70 leading-relaxed">Google Meet ya da alternatif sistemler ile qr menü oluşturma, fiyat girme, kategori seçenekleri gibi tüm süreçleri bire bir gösteriyoruz. Sonrasında her zaman bir telefon uzağınızdayız.</p>
                        </div>
                    </RevealAnimation>
                </div>

                {/* Special Offer Section - EMOTICONS ALLOWED HERE */}
                <RevealAnimation delay={0.2} direction="up" offset={30}>
                    <div className="relative bg-gradient-to-br from-[#000080] to-[#01014a] rounded-[40px] p-10 md:p-16 mb-24 overflow-hidden group shadow-[0_12px_48px_-12px_rgba(0,0,128,0.4)]">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400 opacity-5 blur-[120px] -translate-y-1/2 translate-x-1/2"></div>

                        <div className="relative z-10 max-w-4xl">
                            <span className="badge badge-cyan bg-cyan-500/20 text-cyan-300 border-none mb-6 inline-block uppercase tracking-widest text-[10px] font-bold">Özel Fırsat</span>
                            <h2 className="text-heading-3 md:text-heading-2 font-bold text-white mb-8">
                                İşletmenizin Hem Web Sitesi Hemde QR Menüsü Olsun İster Misiniz?
                            </h2>
                            <p className="text-xl text-white/80 leading-relaxed mb-12">
                                Özellikle merkezi lokasyondaki bir işletmeyseniz hem potansiyel müşterilerinizi daha fazla etkilemek ve ufak bir reklam çalışması ile gelen ziyaretçi sayısını artırmak çok kolay olacaktır.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                                {[
                                    { emoji: '📢', text: 'Ufak bir reklam çalışmasıyla çok daha fazla kişiye ulaşabilirsiniz.' },
                                    { emoji: '⚡', text: 'Temassız, hızlı ve pratik menü kullanımıyla müşteri memnuniyetini artırın.' },
                                    { emoji: '🌐', text: 'Sadece menü değil, işletmenizin tüm bilgilerini ve imajını dijital ortamda yansıtın.' },
                                    { emoji: '📊', text: 'QR menü ve web sitesi birlikte çalışarak görünürlüğünüzü ve ziyaretçi sayınızı artırır.' },
                                    { emoji: '🏆', text: 'Çevrenizdeki rakip işletmelere göre daha modern ve dikkat çekici bir imaj elde edin.' },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 items-center group/item hover:translate-x-1 transition-transform">
                                        <span className="text-3xl filter drop-shadow-md">{item.emoji}</span>
                                        <p className="text-white/90 font-medium text-lg leading-snug">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </RevealAnimation>

                {/* Advantages Area */}
                <RevealAnimation delay={0.2}>
                    <div className="text-center mb-16">
                        <span className="badge badge-cyan mb-4 inline-block">Avantajlar</span>
                        <h2 className="text-heading-3 font-semibold dark:text-white mb-6">QR Menü Kullanmanın Avantajları Nelerdir?</h2>
                        <p className="text-lg text-secondary/70 dark:text-white/70 max-w-3xl mx-auto">Restoran türünüz ne olursa olsun, QR menü sayesinde hem geliriniz artacak hem de iş yükünüz ciddi anlamda azalacaktır.</p>
                    </div>
                </RevealAnimation>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
                    {advantages.map((adv, i) => (
                        <RevealAnimation key={i} delay={0.2 + i * 0.1} direction="up" offset={30} className="h-full">
                            <div className="bg-gradient-to-br from-white/60 to-white/20 dark:from-background-6/60 dark:to-background-6/20 backdrop-blur-2xl border border-white/40 dark:border-white/5 rounded-[32px] p-8 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] transition-all duration-500 hover:-translate-y-2 h-full flex flex-col group">
                                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-600 mb-6 group-hover:scale-110 transition-transform">
                                    {adv.icon}
                                </div>
                                <h3 className="text-lg font-bold dark:text-white mb-4">{adv.title}</h3>
                                <p className="text-secondary/70 dark:text-white/70 text-sm leading-relaxed">{adv.desc}</p>
                            </div>
                        </RevealAnimation>
                    ))}
                </div>

                {/* FAQ Area */}
                <RevealAnimation delay={0.2}>
                    <div className="text-center mb-12">
                        <h2 className="text-heading-3 font-semibold dark:text-white mb-4">Sık Yaralan Sorular</h2>
                        <div className="h-1 w-20 bg-cyan-500 mx-auto rounded-full opacity-50"></div>
                    </div>
                </RevealAnimation>

                <div className="max-w-4xl mx-auto space-y-4">
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            className="bg-white/60 dark:bg-background-6/40 backdrop-blur-md border border-white/40 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm"
                        >
                            <button
                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                className="w-full flex items-center justify-between p-6 text-left cursor-pointer transition-colors hover:bg-black/2 dark:hover:bg-white/2"
                            >
                                <span className="font-semibold text-lg dark:text-white">{faq.q}</span>
                                <svg
                                    className={`w-5 h-5 transition-transform duration-300 ${openFaq === i ? 'rotate-180 text-cyan-500' : 'text-secondary/30'}`}
                                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {openFaq === i && (
                                <div className="px-6 pb-6 pt-2 border-t border-secondary/5 dark:border-white/5 animate-slideDown">
                                    <p className="text-secondary/70 dark:text-white/70 leading-relaxed text-base">
                                        {faq.a}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

            </div>
        </main>
    );
}
