import { MobileMenuEntry } from '@/components/shared/mobile-menu/MobileMenu';
import { FooterOneData } from '@/interface';

// Mobile menu now mirrors the desktop header menu 1:1
export const mobileMenuData: MobileMenuEntry[] = [
  { id: 'home', label: 'Anasayfa', href: '/' },
  {
    id: 'company',
    label: 'Kurumsal',
    submenu: [
      { id: 'about', label: 'Hakkımızda', href: '/hakkimizda' },
      { id: 'references', label: 'Referanslarımız', href: '/referanslarimiz' },
      { id: 'manifesto', label: 'Felsefemiz', href: '/felsefemiz' },
    ],
  },
  {
    id: 'services',
    label: 'Hizmetlerimiz',
    submenu: [
      { id: 'web-tasarim', label: 'Web Tasarım', href: '/web-tasarim' },
      { id: 'google-reklam-yonetimi', label: 'Google Reklam Yönetimi', href: '/google-reklamlari' },
      { id: 'seo', label: 'SEO (Arama Motoru Optimizasyonu)', href: '/istanbul-seo' },
      { id: 'qr-menu', label: 'QR Menü', href: '/qr-menu' },
    ],
  },
  { id: 'calculators', label: 'Hesaplama Araçları', href: '/hesaplama-araclari' },
  { id: 'ebooks', label: 'E-Kitaplar', href: '/e-kitaplar' },
  { id: 'blog', label: 'Ansiklopedi', href: '/blog' },
  { id: 'contact', label: 'İletişim', href: '/iletisim' },
  { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/905519874007' },
];

export const footerData: FooterOneData[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Case Studies', href: '/case-study' },
      { label: 'Contact Us', href: '/iletisim' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Documentation', href: '/documentation' },
      { label: 'Community', href: '/community' },
    ],
  },
  {
    title: 'Legal Policies',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'GDPR Compliance', href: '/gdpr' },
    ],
  },
];
