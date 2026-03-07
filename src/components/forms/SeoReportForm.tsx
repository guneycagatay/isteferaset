'use client';

import { useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';
import { saveFormSubmission } from '@/app/karargah/forms/actions';

export default function SeoReportForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        websiteUrl: '',
        keywords: '',
        name: '',
        phone: ''
    });

    const handleNext = () => setStep(s => Math.min(s + 1, 3));
    const handlePrev = () => setStep(s => Math.max(s - 1, 1));
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await saveFormSubmission({
            sourcePage: 'SEO Rapor Formu',
            name: formData.name,
            phone: formData.phone,
            details: `Anahtar Kelimeler: ${formData.keywords}`,
            website: formData.websiteUrl
        });
        setIsSubmitting(false);
        setStep(4); // Success step
    };

    const handleWhatsAppSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await saveFormSubmission({
            sourcePage: 'SEO Rapor Formu (WhatsApp)',
            name: formData.name,
            phone: formData.phone,
            details: `Anahtar Kelimeler: ${formData.keywords}`,
            website: formData.websiteUrl
        });
        setIsSubmitting(false);
        setStep(4);

        const message = `Merhaba, ücretsiz SEO Analizi Raporu talep ediyorum.\n\nİsim: ${formData.name}\nTelefon: ${formData.phone}\nWeb Sitesi: ${formData.websiteUrl}\nHedef Anahtar Kelimeler: ${formData.keywords || 'Belirtilmedi'}`;
        const whatsappUrl = `https://wa.me/905519874007?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section className="mt-12 mb-24 relative z-10 w-full">
            <RevealAnimation delay={0.2}>
                <div className="text-center mb-10">
                    <span className="badge badge-cyan mb-4 inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400 font-medium text-sm">Ücretsiz Analiz</span>
                    <h2 className="text-heading-3 font-semibold dark:text-white mb-4">Ücretsiz SEO Raporu İster Misiniz?</h2>
                    <p className="text-secondary/60 dark:text-white/60">Sadece 3 adımda sitenizi analiz edelim ve eksiklerinizi size ücretsiz raporlayalım.</p>
                </div>
            </RevealAnimation>

            <div className="max-w-3xl mx-auto w-full">
                <RevealAnimation delay={0.3} direction="up" offset={30}>
                    <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-8 md:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] transition-all duration-500 relative overflow-hidden">

                        {/* Progress Bar */}
                        {step < 4 && (
                            <div className="mb-10 w-full">
                                <div className="flex justify-between text-sm font-medium text-secondary/60 dark:text-white/60 mb-3 px-1">
                                    <span className={step >= 1 ? 'text-cyan-600 dark:text-cyan-400' : ''}>1. URL</span>
                                    <span className={step >= 2 ? 'text-cyan-600 dark:text-cyan-400' : ''}>2. Hedef Kelimeler</span>
                                    <span className={step >= 3 ? 'text-cyan-600 dark:text-cyan-400' : ''}>3. İletişim</span>
                                </div>
                                <div className="h-2 w-full bg-secondary/10 dark:bg-white/10 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-cyan-500 transition-all duration-500 ease-out rounded-full"
                                        style={{ width: `${(step / 3) * 100}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="relative min-h-[300px] w-full">

                            {/* Step 1: Website URL */}
                            <div className={`transition-all duration-500 absolute w-full top-0 left-0 ${step === 1 ? 'opacity-100 translate-x-0 pointer-events-auto relative' : 'opacity-0 -translate-x-12 pointer-events-none'}`}>
                                <h3 className="text-heading-5 mb-6 dark:text-white">Web sitenizin adresini (URL) girin</h3>
                                <div className="space-y-5 mb-8">
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/80 dark:text-white/80 mb-2">Web Siteniz *</label>
                                        <input
                                            type="url"
                                            required
                                            value={formData.websiteUrl}
                                            onChange={e => setFormData({ ...formData, websiteUrl: e.target.value })}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/20 dark:border-white/10 rounded-[14px] px-5 py-4 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all text-secondary dark:text-white"
                                            placeholder="https://www.orneksite.com"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-end items-center mt-8">
                                    <button type="button" onClick={() => { if (formData.websiteUrl) handleNext() }} className={`px-8 py-3.5 rounded-full font-medium transition-all duration-300 ${formData.websiteUrl ? 'bg-cyan-500 text-white hover:shadow-[0_8px_20px_rgba(6,182,212,0.3)] hover:-translate-y-1' : 'bg-secondary/10 dark:bg-white/10 text-secondary/40 dark:text-white/40 cursor-not-allowed'}`}>
                                        Devam Et
                                    </button>
                                </div>
                            </div>

                            {/* Step 2: Hedef Anahtar Kelimeler */}
                            <div className={`transition-all duration-500 absolute w-full top-0 left-0 ${step === 2 ? 'opacity-100 translate-x-0 pointer-events-auto relative' : 'opacity-0 translate-x-12 pointer-events-none'}`}>
                                <h3 className="text-heading-5 mb-6 dark:text-white">Arama motorlarında hangi kelimelerde yükselmek istiyorsunuz?</h3>
                                <div className="space-y-5 mb-8">
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/80 dark:text-white/80 mb-2">Hedef Anahtar Kelimeleriniz *</label>
                                        <textarea
                                            required
                                            value={formData.keywords}
                                            onChange={e => setFormData({ ...formData, keywords: e.target.value })}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/20 dark:border-white/10 rounded-[14px] px-5 py-4 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all text-secondary dark:text-white min-h-[120px] resize-y"
                                            placeholder="Örn: istanbul seo ajansı, bebek giyim, kocaeli nakliyat..."
                                        />
                                        <p className="mt-2 text-xs text-secondary/50 dark:text-white/50">Lütfen kelimelerinizi virgülle ayırarak yazınız.</p>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-8">
                                    <button type="button" onClick={handlePrev} className="text-secondary/60 dark:text-white/60 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium transition-colors px-4 py-2">
                                        Geri Dön
                                    </button>
                                    <button type="button" onClick={() => { if (formData.keywords) handleNext() }} className={`px-8 py-3.5 rounded-full font-medium transition-all duration-300 ${formData.keywords ? 'bg-cyan-500 text-white hover:shadow-[0_8px_20px_rgba(6,182,212,0.3)] hover:-translate-y-1' : 'bg-secondary/10 dark:bg-white/10 text-secondary/40 dark:text-white/40 cursor-not-allowed'}`}>
                                        Devam Et
                                    </button>
                                </div>
                            </div>

                            {/* Step 3: Contact */}
                            <div className={`transition-all duration-500 absolute w-full top-0 left-0 ${step === 3 ? 'opacity-100 translate-x-0 pointer-events-auto relative' : 'opacity-0 translate-x-12 pointer-events-none'}`}>
                                <h3 className="text-heading-5 mb-6 dark:text-white">Raporu kime iletelim?</h3>
                                <div className="space-y-5 mb-8">
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/80 dark:text-white/80 mb-2">Adınız Soyadınız *</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/20 dark:border-white/10 rounded-[14px] px-5 py-4 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all text-secondary dark:text-white"
                                            placeholder="Örn: Ahmet Yılmaz"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-secondary/80 dark:text-white/80 mb-2">Telefon Numaranız *</label>
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full bg-white/50 dark:bg-black/20 border border-secondary/20 dark:border-white/10 rounded-[14px] px-5 py-4 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all text-secondary dark:text-white"
                                            placeholder="0(5XX) XXX XX XX"
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row justify-between items-center mt-8 gap-4 sm:gap-0">
                                    <button type="button" onClick={handlePrev} className="text-secondary/60 dark:text-white/60 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium transition-colors px-4 py-2 w-full sm:w-auto text-left sm:text-center">
                                        Geri Dön
                                    </button>
                                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                                        <button type="button" onClick={handleWhatsAppSubmit} disabled={isSubmitting} className="bg-[#25D366] text-white px-6 py-3.5 rounded-full font-medium shadow-[0_8px_20px_rgba(37,211,102,0.3)] hover:shadow-[0_12px_25px_rgba(37,211,102,0.4)] transition-all duration-300 hover:-translate-y-1 disabled:opacity-50 flex items-center justify-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                                            {isSubmitting ? '...' : 'WhatsApp İle Gönder'}
                                        </button>
                                        <button type="submit" disabled={isSubmitting} className={`px-8 py-3.5 rounded-full font-medium transition-all duration-300 ${formData.name && formData.phone ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-[0_8px_20px_rgba(6,182,212,0.3)] hover:-translate-y-1' : 'bg-secondary/10 dark:bg-white/10 text-secondary/40 dark:text-white/40 cursor-not-allowed'} disabled:opacity-50`}>
                                            {isSubmitting ? '...' : 'Raporu İste'}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Success Step 4 */}
                            <div className={`transition-all duration-500 absolute w-full h-full flex flex-col justify-center items-center text-center top-0 left-0 ${step === 4 ? 'opacity-100 scale-100 pointer-events-auto relative' : 'opacity-0 scale-95 pointer-events-none'}`}>
                                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 mb-6">
                                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-heading-4 mb-3 dark:text-white">Talebiniz Alındı!</h3>
                                <p className="text-secondary/70 dark:text-white/70 text-lg max-w-md mx-auto">
                                    Harika! <strong>{formData.websiteUrl}</strong> sitenizi ve anahtar kelimelerinizi incelemeye başladık. En kısa sürede size ücretsiz SEO raporunuzu ileteceğiz.
                                </p>
                                <button type="button" onClick={() => setStep(1)} className="mt-8 text-cyan-600 dark:text-cyan-400 font-medium hover:text-cyan-500 underline underline-offset-4">
                                    Yeni Bir Analiz İste
                                </button>
                            </div>

                        </form>
                    </div>
                </RevealAnimation>
            </div>
        </section>
    );
}
