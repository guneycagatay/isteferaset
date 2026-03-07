'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import Link from 'next/link';
import { useState } from 'react';
import { cn } from '@/utils/cn';

// Types
export type Category = 'Tüm Araçlar' | 'Dijital Pazarlama Araçları' | 'SEO Araçları' | 'E-Ticaret Araçları' | 'İşletme & Finans Araçları';

interface CalculatorConfig {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    href: string;
    category: Category;
}

const categories: Category[] = ['Tüm Araçlar', 'Dijital Pazarlama Araçları', 'SEO Araçları', 'E-Ticaret Araçları', 'İşletme & Finans Araçları'];

const calculators: CalculatorConfig[] = [
    // --- Öne Çıkan Araçlar ---
    {
        id: 'kdv-hesaplama',
        title: 'KDV Hesaplama',
        description: 'KDV ekleyin, KDV çıkarın veya sadece vergi tutarını hesaplayın — hepsi tek araçta.',
        href: '/kdv-hesaplama',
        category: 'İşletme & Finans Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>,
    },

    {
        id: 'roas-calc',
        title: 'ROAS Hesaplama',
        description: 'Reklam harcamanızın getirisini hızlıca ölçerek kampanya sağlığını analiz edin.',
        href: '/roas-hesaplama',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" /></svg>,
    },

    // --- E-Ticaret Araçları ---
    {
        id: 'e-ticaret-kar-marji-hesaplama',
        title: 'E-Ticaret Kâr Marjı Hesaplama',
        description: 'Ürün satışlarınızdan elde edeceğiniz net kârı ve kâr marjı yüzdesini hesaplayın.',
        href: '/e-ticaret-kar-marji-hesaplama',
        category: 'E-Ticaret Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>,
    },
    {
        id: 'urun-satis-fiyati-hesaplama',
        title: 'Ürün Satış Fiyatı Hesaplama',
        description: 'Hedeflediğiniz kâr marjına ulaşmak için ideal satış fiyatınızı belirleyin.',
        href: '/urun-satis-fiyati-hesaplama',
        category: 'E-Ticaret Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" /></svg>,
    },
    {
        id: 'ortalama-sepet-tutari-hesaplama',
        title: 'Ortalama Sepet Tutarı (AOV)',
        description: 'Müşterilerinizin sitenizde sepete eklediği ortalama sipariş değerini analiz edin.',
        href: '/ortalama-sepet-tutari-hesaplama',
        category: 'E-Ticaret Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg>,
    },
    {
        id: 'e-ticaret-break-even-hesaplama',
        title: 'Başabaş Noktası (Break-even)',
        description: 'E-ticarette zarar etmeyi bırakıp kâra geçeceğiniz başabaş noktasını hesaplayın.',
        href: '/e-ticaret-break-even-hesaplama',
        category: 'E-Ticaret Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>,
    },
    {
        id: 'satis-basina-reklam-maliyeti-hesaplama',
        title: 'Satış Başına Maliyet',
        description: 'Her başarılı satış için ödediğiniz reklam maliyetini (CPA/CPS) öğrenin.',
        href: '/satis-basina-reklam-maliyeti-hesaplama',
        category: 'E-Ticaret Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z" /></svg>,
    },
    {
        id: 'komisyon-hesaplama',
        title: 'Pazaryeri Komisyonu',
        description: 'Trendyol, Hepsiburada gibi pazaryerleri için komisyon oranlarınızı netleştirin.',
        href: '/komisyon-hesaplama',
        category: 'E-Ticaret Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>,
    },
    {
        id: 'kargo-karlilik-hesaplama',
        title: 'Kargo Kârlılığı',
        description: 'Kargo ücretleri ve desi maliyetlerinin kâr marjınıza etkisini analiz edin.',
        href: '/kargo-karlilik-hesaplama',
        category: 'E-Ticaret Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>,
    },

    // --- SEO Araçları ---
    {
        id: 'seo-karakter-sayaci',
        title: 'SEO Karakter Sayacı',
        description: 'Meta başlık ve açıklama uzunluklarını arama motoru standartlarına göre optimize edin.',
        href: '/seo-karakter-sayaci',
        category: 'SEO Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>,
    },
    {
        id: 'url-slug-olusturucu',
        title: 'URL Slug Oluşturucu',
        description: 'Sayfa başlıklarınızı saniyeler içinde özel karakter içermeyen SEO dostu linklere çevirin.',
        href: '/url-slug-olusturucu',
        category: 'SEO Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" /></svg>,
    },
    {
        id: 'seo-trafik-degeri-hesaplama',
        title: 'SEO Trafik Değeri',
        description: 'Sitenize gelen organik trafiğin reklam karşılığındaki parasal eşdeğerini hesaplayın.',
        href: '/seo-trafik-degeri-hesaplama',
        category: 'SEO Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" /></svg>,
    },
    {
        id: 'seo-potansiyel-trafik-hesaplayici',
        title: 'Potansiyel Trafik Hesaplayıcı',
        description: 'Sıralamalarda yükselmeniz durumunda web sitenizin yaşayacağı trafik artışını öngörün.',
        href: '/seo-potansiyel-trafik-hesaplayici',
        category: 'SEO Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" /></svg>,
    },
    {
        id: 'anahtar-kelime-trafik-degeri-hesaplama',
        title: 'Anahtar Kelime Trafik Değeri',
        description: 'Belirli bir anahtar kelimenin getirebileceği ziyaretçi sayısını ve potansiyel değeri ölçün.',
        href: '/anahtar-kelime-trafik-degeri-hesaplama',
        category: 'SEO Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.543L6.166 4.366M12 2.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" /></svg>,
    },
    {
        id: 'organik-trafik-gelir-tahmin-araci',
        title: 'Organik Gelir Tahmini',
        description: 'SEO çalışmalarınızın yarattığı trafiğin ne kadar gelir üretebileceğini tahmin edin.',
        href: '/organik-trafik-gelir-tahmin-araci',
        category: 'SEO Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.306a11.95 11.95 0 015.814-5.518l2.74-1.22m0 0l-5.94-2.281m5.94 2.28l-2.28 5.941" /></svg>,
    },

    {
        id: 'indirim-hesaplama',
        title: 'İndirim Hesaplama',
        description: 'İndirim uygulanmış bir ürünün ilk fiyatını veya kampanyadaki net tutarını kolayca görün.',
        href: '/indirim-hesaplama',
        category: 'İşletme & Finans Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V4.245c0-.754-.726-1.294-1.453-1.096A60.07 60.07 0 0 1 2.25 5.25v13.5Zm15.978-8.95c.57.141 1.144.298 1.714.471M2.25 12c3.896-.75 7.854-1.125 11.964-1.125" /></svg>,
    },
    {
        id: 'satis-karlilik-hesaplama',
        title: 'Satış Kârlılığı',
        description: 'Genel hizmet, ticaret ve B2B işlemlerinizde yatırım maliyeti sonrası net kârlılığı hesaplayın.',
        href: '/satis-karlilik-hesaplama',
        category: 'İşletme & Finans Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>,
    },

    // --- Dijital Pazarlama Araçları ---
    {
        id: 'break-even-roas',
        title: 'Break-even ROAS',
        description: 'Reklamlarınızda zarar etmemek için gereken minimum ROAS değerini hesaplayın.',
        href: '/break-even-roas-hesaplama',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>,
    },
    {
        id: 'cpa-calc',
        title: 'CPA (Müşteri Edinme)',
        description: 'Her yeni müşteri kazanımı için harcadığınız ortalama reklam maliyetini ölçün.',
        href: '/cpa-hesaplama',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>,
    },
    {
        id: 'conversion-rate',
        title: 'Dönüşüm Oranı',
        description: 'Ziyaretçilerinizin ne kadarının hedeflenen aksiyonu gerçekleştirdiğini ölçün.',
        href: '/donusum-orani-hesaplama',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.543L6.166 4.366M12 2.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" /></svg>,
    },
    {
        id: 'lead-cost',
        title: 'Lead Maliyeti (CPL)',
        description: 'Potansiyel müşteri başına ödediğiniz reklam maliyetini saniyeler içinde hesaplayın.',
        href: '/lead-maliyeti-hesaplama',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .621-.504 1.125-1.125 1.125H4.875c-.621 0-1.125-.504-1.125-1.125v-4.25m16.5 0a2.25 2.25 0 0 0-2.25-2.25H5.625a2.25 2.25 0 0 0-2.25 2.25m16.5 0V9.45c0-.621-.504-1.125-1.125-1.125h-4.465m-10.91 0H4.875c-.621 0-1.125.504-1.125 1.125V14.15m11.75-9.45V3a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75v1.7" /></svg>,
    },
    {
        id: 'ltv-calc',
        title: 'Müşteri Ömür Boyu Değeri',
        description: 'Bir müşterinin işletmenize kazandıracağı toplam değeri (LTV) öngörün.',
        href: '/ltv-hesaplama',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0a5.995 5.995 0 0 0-4.058-3.006L12 12.054l-.001.01m4.058 3.007c-.126.117-.258.228-.394.332m-8.606-.332a5.995 5.995 0 0 1 4.058-3.006l.001-.01m-4.058 3.006c.126.117.258.228.394.332m-3.473 2.866a9.094 9.094 0 0 1-3.741-.479 3 3 0 0 1 4.682-2.72m.94 3.198.001.031c0 .225.012.447.037.666A11.944 11.944 0 0 0 12 21c2.17 0 4.207-.576 5.963-1.584A6.062 6.062 0 0 0 18 18.719m-12 0a5.971 5.971 0 0 1 .941-3.197m0 0a5.995 5.995 0 0 1 4.058-3.006l-.001-.01m-4.058 3.007c.126.117.258.228.394.332" /></svg>,
    },
    {
        id: 'reklam-roi',
        title: 'Reklam ROI',
        description: 'Reklam yatırımınızın net kârlılık oranını (ROI) profesyonelce hesaplayın.',
        href: '/reklam-roi-hesaplama',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" /></svg>,
    },
    {
        id: 'satis-hunisi',
        title: 'Satış Hunisi (Funnel)',
        description: 'Pazarlama huninizin her aşamasındaki kayıp ve kazanım oranlarını analiz edin.',
        href: '/satis-hunisi-hesaplayici',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z" /></svg>,
    },
    {
        id: 'lp-conversion',
        title: 'Landing Page Dönüşüm Oranı',
        description: 'Varış sayfanızın etkileşim gücünü ve dönüşüm verimliliğini ölçün.',
        href: '/landing-page-donusum-hesaplama',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" /></svg>,
    },
    {
        id: 'whatsapp-lead',
        title: 'WhatsApp Lead Değeri',
        description: 'WhatsApp üzerinden gelen taleplerin işletmeniz için maddi karşılığını hesaplayın.',
        href: '/whatsapp-lead-deger-hesaplama',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-10.6 8.38 8.38 0 0 1 3.8.9L22 4l-1.5 5.5Z"></path></svg>,
    },
    {
        id: 'yuzde-hesaplayici',
        title: 'Yüzde Hesaplayıcı',
        description: 'Pazarlama metriklerini ve artış oranlarını saniyeler içinde kolayca hesaplayın.',
        href: '/yuzde-hesaplayici',
        category: 'Dijital Pazarlama Araçları',
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-3-3V18m-3-3V18M3 12h18M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" /></svg>,
    },
];

const CalculationToolsPage = () => {
    const [activeCategory, setActiveCategory] = useState<Category>('Tüm Araçlar');

    const filteredCalculators = calculators.filter(calc =>
        activeCategory === 'Tüm Araçlar' || calc.category === activeCategory
    );

    return (
        <main className="bg-background-3 dark:bg-background-7 min-h-screen pt-[160px] pb-[100px]">
            <div className="main-container">

                {/* Header Section (Glassmorphism) */}
                <section className="mb-20 max-w-4xl mx-auto">
                    <RevealAnimation direction="up" delay={0.1}>
                        <div className="bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[32px] p-10 md:p-14 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
                            <span className="badge badge-cyan mb-6 inline-block uppercase tracking-[0.2em] text-[10px] font-bold">Hesaplama Araçları</span>
                            <h1 className="text-heading-3 md:text-heading-2 font-bold dark:text-white mb-6">
                                Gününüzü Kolaylaştıran Pratik Araçlar
                            </h1>
                            <p className="text-lg md:text-xl text-secondary/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
                                SEO, içerik üretimi ve pazarlama süreçlerinizi hızlandıracak, kullanımı kolay dijital yardımcılarla işinizi saniyeler içinde çözün.
                            </p>
                        </div>
                    </RevealAnimation>
                </section>

                {/* Categories Filter (Glassmorphism Tabs) */}
                <RevealAnimation direction="up" delay={0.15}>
                    <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-6 py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 backdrop-blur-xl border relative z-10",
                                    activeCategory === cat
                                        ? "bg-cyan-500 text-white border-cyan-500 shadow-[0_0_24px_rgba(6,182,212,0.4)]"
                                        : "bg-white/40 dark:bg-background-6/40 border-white/60 dark:border-white/10 text-secondary dark:text-white/70 hover:bg-white/60 dark:hover:bg-background-6/60 hover:-translate-y-1 hover:shadow-lg"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </RevealAnimation>

                {/* Tools Grid (Glassmorphism Links) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCalculators.map((calc, idx) => (
                        <RevealAnimation key={`${calc.id}-${activeCategory}`} direction="up" delay={0.2 + idx * 0.1} className="h-full">
                            <Link
                                href={calc.href}
                                className="w-full h-full block group bg-gradient-to-br from-white/70 to-white/30 dark:from-background-6/70 dark:to-background-6/30 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[30px] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.4)] relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-cyan-500/10 transition-colors duration-500"></div>

                                <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-500 mb-6 group-hover:scale-110 transition-transform duration-500">
                                    {calc.icon}
                                </div>

                                <h3 className="text-2xl font-bold dark:text-white mb-3 flex items-center gap-2">
                                    {calc.title}
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                    </svg>
                                </h3>

                                <p className="text-secondary/70 dark:text-white/60 text-base leading-relaxed">
                                    {calc.description}
                                </p>
                            </Link>
                        </RevealAnimation>
                    ))}
                </div>

            </div>
        </main>
    );
};

export default CalculationToolsPage;
