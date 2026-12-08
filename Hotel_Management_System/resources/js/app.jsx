import { createInertiaApp } from '@inertiajs/react';
import { Analytics } from '@vercel/analytics/react';
import { BackToTop } from '@/components/back-to-top';
import { TopProgressBar } from '@/components/top-progress-bar';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import { initializeScrollRestoration } from '@/lib/scroll-restoration';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';
const appName = import.meta.env.VITE_APP_NAME || 'GrandStay Hotel';
const showVercelAnalytics =
    Boolean(import.meta.env.VITE_IS_VERCEL) ||
    import.meta.env.VITE_VERCEL_ANALYTICS === 'true';
const HOTEL_PAGE_PREFIXES = [
    'home/',
    'suites/',
    'facilities/',
    'destinations/',
    'experiences/',
    'reviews/',
    'about/',
    'contact/',
    'concierge/',
];
void createInertiaApp({
    title: (title) => (title ? `${appName} | ${title}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'welcome' ||
                HOTEL_PAGE_PREFIXES.some((prefix) => name.startsWith(prefix)):
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                <TopProgressBar />
                {app}
                <BackToTop />
                <Toaster />
                {showVercelAnalytics && <Analytics />}
            </TooltipProvider>
        );
    },
    progress: false,
});
// This will set light / dark mode on load...
initializeTheme();
initializeScrollRestoration();
