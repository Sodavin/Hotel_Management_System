import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Award,
    CalendarCheck2,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from '@/components/hotel/brand-logo';
import { ThemeToggle } from '@/components/hotel/theme-toggle';
import { home } from '@/routes';

const AUTH_SHOWCASE_IMAGE =
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=80';

const MEMBER_PERKS = [
    {
        icon: CalendarCheck2,
        text: 'Instant confirmation & booking history across 6 Cambodian regions',
    },
    {
        icon: Sparkles,
        text: '24/7 Gemini AI & dedicated human hospitality concierge',
    },
    {
        icon: ShieldCheck,
        text: 'Passkey sign-in, digital receipts & effortless stay management',
    },
];

export default function AuthSplitLayout({
    children,
    title = '',
    description = '',
}) {
    const [imageLoaded, setImageLoaded] = useState(false);

    return (
        <div className="grid min-h-svh bg-[#FAF8F5] text-stone-900 antialiased lg:grid-cols-12 dark:bg-[#11100E] dark:text-stone-100">
            {/* Left Luxury Brand Showcase Panel */}
            <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#14110F] p-10 text-white lg:col-span-6 lg:flex xl:col-span-6 xl:p-14">
                {!imageLoaded && (
                    <div
                        aria-hidden="true"
                        className="animate-shimmer absolute inset-0 rounded-none opacity-40"
                    />
                )}
                <img
                    src={AUTH_SHOWCASE_IMAGE}
                    alt="GrandStay luxury resort infinity pool in Cambodia"
                    onLoad={() => setImageLoaded(true)}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                        imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-[#11100E]/95" />

                {/* Top Brand */}
                <div className="relative z-10 flex items-center justify-between gap-4">
                    <BrandLogo variant="light" />
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C580]/35 bg-black/35 px-3.5 py-1 text-[10.5px] font-medium tracking-[0.18em] text-[#F3D89B] uppercase backdrop-blur-md">
                        <Award className="h-3 w-3" />
                        <span>Cambodia Collection</span>
                    </span>
                </div>

                {/* Middle Editorial Story & Perks */}
                <div className="relative z-10 my-auto max-w-lg py-10">
                    <p className="text-[11px] font-semibold tracking-[0.24em] text-[#E6C580] uppercase">
                        GrandStay Guest Portal
                    </p>
                    <h2 className="mt-3 font-serif text-4xl leading-[1.1] font-medium tracking-tight text-white xl:text-5xl">
                        Sanctuaries of{' '}
                        <span className="text-[#E6C580] italic">
                            Khmer Hospitality
                        </span>
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-stone-200/90">
                        Sign in or create your guest membership to reserve
                        riverfront suites, Angkor pool pavilions, and island
                        retreats with effortless confirmation.
                    </p>

                    <ul className="mt-8 space-y-3.5">
                        {MEMBER_PERKS.map((perk) => {
                            const Icon = perk.icon;
                            return (
                                <li
                                    key={perk.text}
                                    className="flex items-start gap-3 text-xs leading-relaxed text-stone-200 sm:text-sm"
                                >
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#E6C580]/40 bg-black/40 text-[#E6C580] backdrop-blur-sm">
                                        <Icon className="h-3.5 w-3.5" />
                                    </span>
                                    <span>{perk.text}</span>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Bottom Footer */}
                <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-xs text-stone-300">
                    <span>Phnom Penh · Siem Reap · Kampot · Kep</span>
                    <span className="font-mono text-[11px] text-[#E6C580]">
                        4.9★ Guest Rated
                    </span>
                </div>
            </aside>

            {/* Right Auth Form Panel */}
            <div className="relative flex flex-col justify-between px-5 py-6 sm:px-10 sm:py-8 lg:col-span-6 xl:col-span-6">
                {/* Top Navigation Utility Bar */}
                <div className="mx-auto flex w-full max-w-md items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="lg:hidden">
                            <BrandLogo variant="auto" />
                        </div>
                        <Link
                            href={home()}
                            className="hidden items-center gap-1.5 rounded-full border border-stone-200/90 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-[#B5893D]/50 hover:text-[#916B29] lg:inline-flex dark:border-stone-800 dark:bg-[#191714] dark:text-stone-300 dark:hover:border-[#D4AD63]/50 dark:hover:text-[#E6C580]"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>Back to Resort</span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-1 rounded-full border border-stone-200/90 bg-white/80 px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-[#B5893D]/50 hover:text-[#916B29] lg:hidden dark:border-stone-800 dark:bg-[#191714] dark:text-stone-300"
                        >
                            <ArrowLeft className="h-3 w-3" />
                            <span>Home</span>
                        </Link>
                        <ThemeToggle />
                    </div>
                </div>

                {/* Centered Auth Card */}
                <div className="mx-auto my-auto w-full max-w-md py-8">
                    <div className="rounded-2xl border border-stone-200/90 bg-white/95 p-7 shadow-[0_20px_50px_-15px_rgba(28,25,23,0.12)] sm:p-9 dark:border-stone-800 dark:bg-[#161411] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
                        <div className="mb-7 text-center">
                            <p className="text-[10.5px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                GrandStay Hotels &amp; Resorts
                            </p>
                            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 dark:text-white">
                                {title}
                            </h1>
                            {description && (
                                <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
                                    {description}
                                </p>
                            )}
                        </div>

                        {children}
                    </div>
                </div>

                {/* Bottom Trust Caption */}
                <div className="mx-auto flex w-full max-w-md items-center justify-between text-[11px] text-stone-400 dark:text-stone-500">
                    <span>Encrypted Guest Access</span>
                    <Link
                        href="/concierge"
                        className="inline-flex items-center gap-1 text-[#916B29] hover:underline dark:text-[#D4AD63]"
                    >
                        <Sparkles className="h-3 w-3" />
                        <span>Need help? AI Concierge</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
