'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { MobileMenuProvider } from '@/context/MobileMenuContext';
import { mobileMenuData } from '@/data/navbar-data';
import { useNavbarScroll } from '@/hooks/useScrollHeader';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import MobileMenu from '../mobile-menu/MobileMenu';
import MobileMenuButton from '../mobile-menu/MobileMenuButton';
import CompanyMenu from './CompanyMenu';
import PartnershipMenu from './PartnershipMenu';

const Navbar = () => {
  const [menuDropdownId, setMenuDropdownId] = useState<string | null>(null);

  const { isScrolled } = useNavbarScroll(150);

  const handleMenuHover = (dropdownId?: string | null) => {
    setMenuDropdownId(dropdownId || null);
  };

  return (
    <MobileMenuProvider>
      <header
        onMouseLeave={() => handleMenuHover(null)}
        className={cn(
          'fixed top-5 inset-x-0 z-50 transition-all duration-500',
          isScrolled && 'top-2',
        )}>
        <div className="main-container">
          <RevealAnimation direction="up" offset={100} delay={0.1} instant>
            <div
              className={cn(
                'border-stroke-2 dark:border-stroke-6 bg-accent dark:bg-background-9 mx-auto flex w-full items-center justify-between rounded-[10px] border px-2.5 py-[10px]',
              )}>
              <div className="flex items-center justify-center">
                <Link href="/" className="inline-flex items-center gap-2">
                  <span className="sr-only">Home</span>
                  <Image
                    src="/images/logo-header.png"
                    alt="TanıtımX Logo"
                    width={500}
                    height={160}
                    className="block h-8 w-auto sm:h-9 md:h-10 lg:h-11 xl:h-10 dark:hidden"
                    priority
                  />
                  <Image
                    src="/images/logo-header-light.png"
                    alt="TanıtımX Logo"
                    width={500}
                    height={160}
                    className="hidden h-8 w-auto sm:h-9 md:h-10 lg:h-11 xl:h-10 dark:block"
                    priority
                  />
                </Link>
              </div>
              <nav className="hidden items-center xl:flex">
                <ul className="flex items-center">
                  {/* Anasayfa */}
                  <li className="relative cursor-pointer py-1.5">
                    <Link
                      href="/"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-3 py-1 font-normal transition-all duration-200">
                      <span>Anasayfa</span>
                    </Link>
                  </li>

                  {/* Kurumsal Dropdown */}
                  <li
                    className="group/item relative cursor-pointer py-1.5"
                    data-menu="company-mega-menu"
                    onMouseEnter={() => handleMenuHover('company-mega-menu')}>
                    <button
                      type="button"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex cursor-pointer items-center gap-1 rounded-full border border-transparent px-3 py-1 font-normal transition-all duration-200">
                      <span>Kurumsal</span>
                      <span className="block origin-center translate-y-px transition-all duration-300 group-hover/item:rotate-180">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                        </svg>
                      </span>
                    </button>
                    <CompanyMenu menuDropdownId={menuDropdownId} setMenuDropdownId={setMenuDropdownId} />
                  </li>

                  {/* Hizmetlerimiz Dropdown */}
                  <li
                    className="group/item relative cursor-pointer py-1.5"
                    data-menu="partnership-dropdown-menu"
                    onMouseEnter={() => handleMenuHover('partnership-dropdown-menu')}>
                    <button
                      type="button"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex cursor-pointer items-center gap-1 rounded-full border border-transparent px-3 py-1 font-normal transition-all duration-200">
                      <span>Hizmetlerimiz</span>
                      <span className="block origin-center translate-y-px transition-all duration-300 group-hover/item:rotate-180">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                        </svg>
                      </span>
                    </button>
                    <PartnershipMenu menuDropdownId={menuDropdownId} setMenuDropdownId={setMenuDropdownId} />
                  </li>

                  {/* Diğer Statik Linkler */}
                  <li className="relative cursor-pointer py-1.5">
                    <Link
                      href="/hesaplama-araclari"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-3 py-1 font-normal transition-all duration-200">
                      <span>Hesaplama Araçları</span>
                    </Link>
                  </li>
                  <li className="relative cursor-pointer py-1.5">
                    <Link
                      href="/e-kitaplar"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-3 py-1 font-normal transition-all duration-200">
                      <span>E-Kitaplar</span>
                    </Link>
                  </li>
                  <li className="relative cursor-pointer py-1.5">
                    <Link
                      href="/blog"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-3 py-1 font-normal transition-all duration-200">
                      <span>Ansiklopedi</span>
                    </Link>
                  </li>
                  <li className="relative cursor-pointer py-1.5">
                    <Link
                      href="/iletisim"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-3 py-1 font-normal transition-all duration-200">
                      <span>İletişim</span>
                    </Link>
                  </li>
                </ul>
              </nav>
              <div className="hidden items-center justify-center xl:flex">
                <Link href="https://wa.me/905519874007" target="_blank" className="btn btn-md btn-primary hover:btn-white-dark dark:hover:btn-white !px-6">
                  <span>WhatsApp</span>
                </Link>
              </div>
              <MobileMenuButton />
            </div>
          </RevealAnimation>
        </div>
      </header>
      <MobileMenu menuData={mobileMenuData} />
    </MobileMenuProvider>
  );
};

Navbar.displayName = 'Navbar';
export default Navbar;
