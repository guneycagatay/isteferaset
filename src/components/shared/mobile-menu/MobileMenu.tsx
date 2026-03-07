// crypto marketing mobile menu
'use client';

import { useMobileMenuContext } from '@/context/MobileMenuContext';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import MenuCloseButton from './MenuCloseButton';
import MobileMenuItem from './MobileMenuItem';

export interface MobileMenuLink {
  id: string;
  label: string;
  href: string;
}

export interface MobileMenuEntry {
  id: string;
  label: string;
  href?: string;
  submenu?: MobileMenuLink[];
}

const isExternalHref = (href: string) => href.startsWith('http://') || href.startsWith('https://');

const MobileMenu = ({ menuData }: { menuData: MobileMenuEntry[] }) => {
  const { isOpen, closeMenu } = useMobileMenuContext();

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeMenu}
        className={cn(
          'fixed inset-0 z-[9998] bg-black/40 backdrop-blur-[1px] transition-opacity duration-300 xl:hidden',
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
        aria-hidden
      />

      <aside
        className={cn(
          'dark:bg-background-8 scroll-bar fixed top-0 right-0 z-[9999] h-screen w-full translate-x-full bg-white transition-all duration-300 sm:w-[420px] sm:rounded-l-3xl xl:hidden',
          isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0',
        )}
        aria-hidden={!isOpen}
        aria-label="Mobil menü">
        <div className="space-y-4 p-5 sm:p-8 lg:p-9">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" onClick={closeMenu} className="inline-flex items-center">
              <span className="sr-only">Home</span>
              <Image
                src="/images/logo-header.png"
                alt="TanıtımX"
                width={320}
                height={120}
                className="block h-8 w-auto sm:h-9 dark:hidden"
                priority
              />
              <Image
                src="/images/logo-header-light.png"
                alt="TanıtımX"
                width={320}
                height={120}
                className="hidden h-8 w-auto sm:h-9 dark:block"
                priority
              />
            </Link>

            <MenuCloseButton />
          </div>

          {/* menu items list */}
          <div className="scroll-bar mt-6 h-[85vh] w-full overflow-x-hidden pb-10">
            <p className="text-secondary dark:text-accent text-tagline-1 before:bg-stroke-4 dark:before:bg-stroke-6 relative mb-2 block font-normal before:absolute before:top-1/2 before:-right-16 before:h-px before:w-full before:-translate-y-1/2 before:content-['']">
              Menü
            </p>

            <ul className="space-y-2">
              {menuData.map((item) => {
                const hasSubmenu = (item.submenu?.length ?? 0) > 0;

                if (!hasSubmenu && item.href) {
                  const external = isExternalHref(item.href);
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-secondary/80 transition-all duration-200 hover:bg-black/[0.04] hover:text-secondary dark:text-accent/80 dark:hover:bg-white/10 dark:hover:text-accent">
                        <span>{item.label}</span>
                        {external && (
                          <span className="text-xs text-secondary/40 dark:text-accent/40">↗</span>
                        )}
                      </Link>
                    </li>
                  );
                }

                return (
                  <MobileMenuItem key={item.id} id={item.id} title={item.label} hasSubmenu={hasSubmenu}>
                    <ul>
                      {item.submenu?.map((subItem) => {
                        const external = isExternalHref(subItem.href);
                        return (
                          <li key={subItem.id}>
                            <Link
                              href={subItem.href}
                              onClick={closeMenu}
                              target={external ? '_blank' : undefined}
                              rel={external ? 'noopener noreferrer' : undefined}
                              className="text-tagline-1 text-secondary dark:text-accent ml-4 block rounded-lg px-2 py-2 text-left font-normal transition-all duration-200 hover:bg-black/[0.04] dark:hover:bg-white/10">
                              {subItem.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </MobileMenuItem>
                );
              })}
            </ul>
          </div>
        </div>
      </aside>
    </>
  );
};

MobileMenu.displayName = 'MobileMenu';
export default MobileMenu;
