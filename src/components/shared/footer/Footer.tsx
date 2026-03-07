import RevealAnimation from '@/components/animation/RevealAnimation';
import { footerLinks } from '@/data/footer-data';
import { cn } from '@/utils/cn';
import behance from '@public/images/icons/behance.svg';
import dribbble from '@public/images/icons/dribbble.svg';
import facebook from '@public/images/icons/facebook.svg';
import instagram from '@public/images/icons/instagram.svg';
import linkedin from '@public/images/icons/linkedin.svg';
import youtube from '@public/images/icons/youtube.svg';
import gradientImg from '@public/images/ns-img-532.png';
import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '../ThemeToggle';
import FooterDivider from './FooterDivider';

const Footer = ({ className }: { className?: string }) => {
  return (
    <footer className={cn('bg-secondary dark:bg-background-8 relative z-50 overflow-hidden', className)}>
      <figure className="pointer-events-none absolute -top-[1320px] left-1/2 -z-[1] size-[1635px] -translate-x-1/2 select-none">
        <Image src={gradientImg} alt="footer-four-gradient" className="size-full object-cover" />
      </figure>
      <div className="main-container px-5">
        <div className="grid grid-cols-12 justify-between gap-x-0 gap-y-16 pt-16 pb-12 xl:pt-[90px]">
          <div className="col-span-12 xl:col-span-4">
            <div className="max-w-[306px]">
              <Link href="/" className="inline-flex items-center gap-2">
                <Image
                  src="/images/brand/logo-light.png"
                  alt="TanıtımX Logo"
                  width={220}
                  height={80}
                  className="h-auto w-auto max-h-[85px]"
                />
              </Link>
              <p className="text-accent/60 text-tagline-1 mt-4 mb-7 font-normal">
                TanıtımX Dijital, özellikle küçük ölçekli işletmelerin dijital varlıklarını oluşturması amacıyla kurulmuş ve tüm hizmetlerini buna göre dizayn etmiştir.
              </p>
              <div className="flex items-center gap-3">
                <Link target="_blank" href="https://www.instagram.com/tanitimxdijital/">
                  <span className="sr-only">Instagram</span>
                  <Image className="size-6" src={instagram} alt="Instagram" />
                </Link>
                <div className="bg-stroke-1/20 h-6 w-px" />
                <Link target="_blank" href="https://www.facebook.com/tanitimxcom/?locale=cx_PH">
                  <span className="sr-only">Facebook</span>
                  <Image className="size-6" src={facebook} alt="Facebook" />
                </Link>
                <div className="bg-stroke-1/20 h-6 w-px" />
                <Link target="_blank" href="https://www.youtube.com/@cagatayguneycom">
                  <span className="sr-only">Youtube</span>
                  <Image className="size-6" src={youtube} alt="Youtube" />
                </Link>
                <div className="bg-stroke-1/20 h-6 w-px" />
                <Link target="_blank" href="https://wa.me/905519874007">
                  <span className="sr-only">Whatsapp</span>
                  <svg className="size-6 fill-white" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.316 1.592 5.43.001 9.85-4.417 9.852-9.847.002-5.43-4.415-9.848-9.845-9.848-5.429 0-9.85 4.417-9.852 9.848 0 2.115.603 4.15 1.84 5.864l1.044 1.441-1.112 4.061 4.145-1.087-1.488-1.024zm10.294-7.1c-.269-.134-1.594-.787-1.841-.876-.246-.089-.427-.134-.607.134-.181.269-.696.876-.853 1.055-.157.179-.314.202-.583.067-.27-.133-1.137-.419-2.166-1.338-.801-.714-1.342-1.597-1.5-1.865-.157-.269-.017-.415.118-.549.121-.12.269-.314.403-.471.134-.157.179-.269.269-.448.09-.179.045-.336-.022-.471-.067-.134-.607-1.461-.831-2.001-.219-.524-.439-.453-.607-.46l-.517-.013c-.18 0-.471.067-.719.336-.246.269-.942.921-.942 2.245s.965 2.605 1.1 2.784c.134.179 1.897 2.897 4.594 4.06.642.277 1.143.442 1.532.565.644.205 1.23.176 1.693.107.517-.078 1.594-.651 1.818-1.279.224-.628.224-1.166.157-1.279-.067-.112-.246-.179-.516-.314z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-span-12 grid grid-cols-12 gap-x-0 gap-y-8 xl:col-span-8">
            {footerLinks.map(({ title, links }, index) => (
              <div className="col-span-12 md:col-span-4" key={title}>
                <div className="space-y-8">
                  <p className="sm:text-heading-6 text-tagline-1 text-primary-50 font-normal">{title}</p>
                  <ul className="space-y-5">
                    {links.map(({ label, href }) => (
                      <li key={label}>
                        <Link href={href} className="footer-link">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative pt-[26px] pb-[42px] text-center">
          <FooterDivider className="bg-accent/10 dark:bg-stroke-6" />
          <p className="text-tagline-1 text-primary-50 font-normal">
            TanıtımX Dijital tarafından sevgi ve emek ile hazırlanmıştır.
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-3">
            <Link href="/gizlilik-sozlesmesi" className="text-tagline-1 text-primary-50/50 hover:text-primary-50 transition-colors">
              Gizlilik Sözleşmesi
            </Link>
            <Link href="/kvkk-aydinlatma-metni" className="text-tagline-1 text-primary-50/50 hover:text-primary-50 transition-colors">
              KVKK Aydınlatma Metni
            </Link>
            <Link href="/cerez-politikasi" className="text-tagline-1 text-primary-50/50 hover:text-primary-50 transition-colors">
              Çerez Politikası
            </Link>
          </div>
        </div>
      </div>
      <ThemeToggle />
    </footer>
  );
};

Footer.displayName = 'Footer';
export default Footer;
