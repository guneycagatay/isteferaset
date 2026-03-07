'use client';

import ThemeToggle from '../shared/ThemeToggle';
import { Bell, User } from 'lucide-react';
import { usePathname } from 'next/navigation';

const Header = () => {
    const pathname = usePathname();

    // Format title from pathname
    const getTitle = () => {
        const segments = pathname.split('/').filter(Boolean);
        if (segments.length <= 1) return 'Genel Bakış';

        const lastSegment = segments[segments.length - 1];
        return lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1).replace(/-/g, ' ');
    };

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-secondary/10 bg-white/80 px-4 backdrop-blur-md dark:border-stroke-7 dark:bg-background-6/80 sm:px-8">
            <div>
                <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
                    {getTitle()}
                </h1>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <ThemeToggle />

                <button className="relative rounded-full p-2 text-secondary/60 hover:bg-secondary/5 dark:text-accent/60 dark:hover:bg-accent/5">
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-500"></span>
                </button>

                <div className="h-8 w-px bg-secondary/10 dark:bg-stroke-7"></div>

                <div className="flex items-center gap-3 pl-2">
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-medium">Admin</p>
                        <p className="text-xs text-secondary/40 dark:text-accent/40 text-tagline-3">Hoş geldin</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/10 text-primary-500">
                        <User className="h-6 w-6" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
