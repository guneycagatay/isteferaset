import { FooterData } from '@/interface';

export const footerLinks: FooterData[] = [
  {
    title: 'Kurumsal',
    links: [
      { label: 'Hakkımızda', href: '/hakkimizda' },
      { label: 'Referanslarımız', href: '/referanslarimiz' },
      { label: 'Felsefemiz', href: '/felsefemiz' },
      { label: 'E-Kitaplar', href: '/e-kitaplar' },
    ],
  },
  {
    title: 'Hizmetlerimiz',
    links: [
      { label: 'Web Tasarım', href: '/web-tasarim' },
      { label: 'SEO', href: '/istanbul-seo' },
      { label: 'Google Reklamları', href: '/google-reklamlari' },
      { label: 'QR Menü', href: '/qr-menu' },
    ],
  },
  {
    title: 'Ücretsiz Araçlar',
    links: [
      { label: 'ROAS Hesaplama', href: '/roas-hesaplama' },
      { label: 'KDV Hesaplama', href: '/kdv-hesaplama' },
      { label: 'Ürün Fiyatı Hesaplama', href: '/urun-satis-fiyati-hesaplama' },
      { label: 'Tüm Araçlar', href: '/hesaplama-araclari' },
    ],
  },
];
