'use client';

import { useMobileMenuContext } from '@/context/MobileMenuContext';
import { cn } from '@/utils/cn';
import { ReactNode } from 'react';

interface MobileMenuItemProps {
  id: string;
  title: string;
  children?: ReactNode;
  hasSubmenu?: boolean;
}

const MobileMenuItem = ({ id, title, children, hasSubmenu = false }: MobileMenuItemProps) => {
  const { activeSubmenu, toggleSubmenu } = useMobileMenuContext();

  const isActive = activeSubmenu === id;

  const handleToggle = () => {
    if (hasSubmenu) {
      toggleSubmenu(id);
    }
  };

  return (
    <li className="space-y-2">
      <button
        onClick={handleToggle}
        className={cn(
          'flex w-full items-center justify-between rounded-xl px-3 py-3 transition-all duration-200',
          'hover:bg-black/[0.04] dark:hover:bg-white/10',
          isActive && 'bg-black/[0.04] dark:bg-white/10',
        )}
        aria-expanded={hasSubmenu ? isActive : undefined}
        aria-controls={hasSubmenu ? `submenu-${id}` : undefined}>
        <span
          className={cn(
            'block text-sm font-medium transition-colors duration-300',
            isActive ? 'text-secondary dark:text-accent' : 'text-secondary/70 dark:text-accent/70',
          )}>
          {title}
        </span>
        {hasSubmenu && (
          <span
            className={cn(
              'stroke-secondary/60 dark:stroke-accent/60 size-5 transition-transform duration-300 ease-in-out',
              isActive && 'rotate-90',
            )}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">
              <path d="M8 12L12 8L8 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </button>

      {hasSubmenu && children && (
        <div
          id={`submenu-${id}`}
          className={cn(
            'ml-1.5 w-full overflow-y-hidden rounded-xl bg-white/60 dark:bg-white/5 border border-black/[0.04] dark:border-white/10 transition-[height,opacity] duration-300 ease-in-out',
            isActive ? 'pointer-events-auto h-fit opacity-100' : 'pointer-events-none h-0 opacity-0',
          )}>
          {children}
        </div>
      )}
    </li>
  );
};

MobileMenuItem.displayName = 'MobileMenuItem';
export default MobileMenuItem;
