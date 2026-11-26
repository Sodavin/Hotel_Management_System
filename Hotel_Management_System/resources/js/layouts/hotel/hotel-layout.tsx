import { router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { HotelFooter } from '@/components/hotel/hotel-footer';
import { HotelNavbar } from '@/components/hotel/hotel-navbar';
import { PageLoadingOverlay } from '@/components/hotel/skeletons';

type HotelLayoutProps = {
    children: ReactNode;
    transparentNavbar?: boolean;
};

export function HotelLayout({
    children,
    transparentNavbar = false,
}: HotelLayoutProps) {
    const { url } = usePage();
    const [isNavigating, setIsNavigating] = useState(false);

    useEffect(() => {
        const startHandler = router.on('start', () => setIsNavigating(true));
        const finishHandler = router.on('finish', () => setIsNavigating(false));

        return () => {
            startHandler();
            finishHandler();
        };
    }, []);

    return (
        <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-stone-900 antialiased selection:bg-[#B5893D]/20 selection:text-stone-950 dark:bg-[#11100E] dark:text-stone-100 dark:selection:bg-[#D4AD63]/30 dark:selection:text-white">
            {isNavigating && <PageLoadingOverlay />}
            <HotelNavbar transparentOnTop={transparentNavbar} />
            <main key={url} data-page-animate="" className="flex-1">
                {children}
            </main>
            <HotelFooter />
        </div>
    );
}
