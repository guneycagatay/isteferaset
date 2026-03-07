'use client';

import Sidebar from '@/components/admin/Sidebar';
import Header from '@/components/admin/Header';
import { usePathname } from 'next/navigation';

export default function KarargahLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isLoginPage = pathname === '/karargah';

    if (isLoginPage) {
        return (
            <div className="min-h-screen bg-secondary/[0.02] dark:bg-background-7 flex items-center justify-center antialiased">
                {children}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-secondary/[0.02] dark:bg-background-7 antialiased">
            <Sidebar />

            <div className="lg:pl-64 flex flex-col min-h-screen">
                <Header />

                <main className="flex-1 p-4 sm:p-8">
                    <div className="mx-auto max-w-7xl">
                        {children}
                    </div>
                </main>

                <footer className="border-t border-secondary/10 dark:border-stroke-7 py-6 px-4 sm:px-8 text-center bg-white dark:bg-background-6">
                    <p className="text-xs text-secondary/40 dark:text-accent/40 font-normal">
                        KARARGAH v1.0 — © {new Date().getFullYear()} TanıtımX Dijital
                    </p>
                </footer>
            </div>
        </div>
    );
}
