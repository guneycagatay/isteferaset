'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    FileText,
    PlusCircle,
    Inbox,
    Settings,
    ShieldHalf,
    LogOut
} from 'lucide-react';
import { cn } from '@/utils/cn';

const menuItems = [
    { name: 'Dashboard', href: '/karargah/dashboard', icon: LayoutDashboard },
    { name: 'Blog Posts', href: '/karargah/posts', icon: FileText },
    { name: 'New Post', href: '/karargah/posts/new', icon: PlusCircle },
    { name: 'Bilgi Formları', href: '/karargah/forms', icon: Inbox },
    { name: 'Settings', href: '/karargah/settings', icon: Settings },
];

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-secondary/10 bg-white transition-transform dark:border-stroke-7 dark:bg-background-6 lg:translate-x-0">
            <div className="flex h-full flex-col overflow-y-auto px-3 py-4">
                <div className="mb-10 flex items-center gap-2 px-2">
                    <ShieldHalf className="text-primary-500 h-8 w-8" />
                    <span className="text-xl font-bold tracking-tight">KARARGAH</span>
                </div>

                <nav className="flex-1 space-y-1">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "group flex items-center rounded-lg p-3 text-sm font-medium transition-all duration-200",
                                    isActive
                                        ? "bg-primary-500 text-white shadow-md shadow-primary-500/20"
                                        : "text-secondary/60 hover:bg-secondary/5 dark:text-accent/60 dark:hover:bg-accent/5"
                                )}
                            >
                                <Icon className={cn(
                                    "mr-3 h-5 w-5",
                                    isActive ? "text-white" : "text-secondary/40 dark:text-accent/40 group-hover:text-primary-500"
                                )} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto border-t border-secondary/10 pt-4 dark:border-stroke-7">
                    <Link
                        href="/"
                        className="flex items-center rounded-lg p-3 text-sm font-medium text-secondary/60 hover:bg-secondary/5 dark:text-accent/60 dark:hover:bg-accent/5"
                    >
                        <svg className="mr-3 h-5 w-5 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Siteye Dön
                    </Link>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
