import { Link, usePage } from '@inertiajs/react';
import {
    BookOpen,
    ChevronDown,
    Dumbbell,
    Flag,
    Flame,
    Flower2,
    Menu,
    ShieldCheck,
    Shirt,
    Sparkles,
    User as UserIcon,
    Waves,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandLogo } from '@/components/hotel/brand-logo';
import { MyBookingsDrawer } from '@/components/hotel/my-bookings-drawer';
import { ThemeToggle } from '@/components/hotel/theme-toggle';
import { cn } from '@/lib/utils';
import { dashboard, login, register } from '@/routes';

const HOTEL_FACILITIES = [
    {
        label: 'Mekong View Pool',
        href: '/facilities/mekong-view-pool',
        description:
            'Refresh in our pool with stunning Mekong River views, open daily.',
        icon: Waves,
    },
    {
        label: 'Gym',
        href: '/facilities/gym',
        description:
            'Effective workouts with guidance from professional gym trainers. Stay fit daily.',
        icon: Dumbbell,
    },
    {
        label: 'Steam and Sauna',
        href: '/facilities/steam-and-sauna',
        description:
            'Detox and relax in steam and sauna rooms for ultimate rejuvenation.',
        icon: Flame,
    },
    {
        label: 'Laundry',
        href: '/facilities/laundry',
        description: 'Dry-cleaning service, laundry facilities',
        icon: Shirt,
    },
    {
        label: 'Golf',
        href: '/facilities/golf',
        description:
            'Enjoy scenic championship greens and private practice fairways, open daily.',
        icon: Flag,
    },
    {
        label: 'Spa & Massage',
        href: '/facilities/spa-and-massage',
        description:
            'Pamper yourself with massages, aromatherapy, and specialized beauty treatments.',
        icon: Flower2,
    },
];

const NAV_LINKS = [
    {
        label: 'Suites & Rooms',
        href: '/suites',
        hasFacilitiesDropdown: true,
    },
    { label: 'Destinations', href: '/destinations' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
];
export function HotelNavbar({ transparentOnTop = false }) {
    const { auth } = usePage().props;
    const { url } = usePage();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [facilitiesOpen, setFacilitiesOpen] = useState(false);
    const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false);
    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 36);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    const isTransparent = transparentOnTop && !scrolled && !mobileOpen;
    const isAdmin = auth.user?.role && auth.user.role.toLowerCase() === 'admin';
    const isActive = (href) => url === href || url.startsWith(`${href}?`);
    const isSuitesOrFacilityActive =
        isActive('/suites') || url.startsWith('/facilities/');
    return (
        <header
            className={cn(
                'fixed top-0 right-0 left-0 z-50 transition-all duration-300',
                isTransparent
                    ? 'border-b border-white/10 bg-gradient-to-b from-black/55 to-transparent py-4'
                    : 'border-b border-stone-200/80 bg-[#FAF8F5]/92 py-3 shadow-xs backdrop-blur-md dark:border-stone-800/80 dark:bg-[#12100E]/92',
            )}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Brand */}
                <BrandLogo variant={isTransparent ? 'light' : 'auto'} />

                {/* Center Desktop Nav */}
                <nav
                    aria-label="Primary hotel navigation"
                    className="hidden items-center gap-8 lg:flex xl:gap-12"
                >
                    {NAV_LINKS.map((item) => {
                        const active = item.hasFacilitiesDropdown
                            ? isSuitesOrFacilityActive
                            : isActive(item.href);

                        if (item.hasFacilitiesDropdown) {
                            return (
                                <div
                                    key={item.href}
                                    className="relative"
                                    onMouseEnter={() => setFacilitiesOpen(true)}
                                    onMouseLeave={() =>
                                        setFacilitiesOpen(false)
                                    }
                                >
                                    <Link
                                        href={item.href}
                                        aria-expanded={facilitiesOpen}
                                        className={cn(
                                            'relative inline-flex items-center gap-1 text-[13px] font-medium tracking-wide whitespace-nowrap transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:bg-[#B5893D] after:transition-all after:duration-300 hover:after:w-full dark:after:bg-[#D4AD63]',
                                            active
                                                ? 'after:w-full'
                                                : 'after:w-0',
                                            isTransparent
                                                ? active
                                                    ? 'text-white'
                                                    : 'text-white/90 hover:text-white'
                                                : active
                                                  ? 'text-[#916B29] dark:text-[#E6C580]'
                                                  : 'text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white',
                                        )}
                                    >
                                        <span>{item.label}</span>
                                        <ChevronDown
                                            className={cn(
                                                'h-3.5 w-3.5 transition-transform duration-200',
                                                facilitiesOpen && 'rotate-180',
                                            )}
                                        />
                                    </Link>

                                    {facilitiesOpen && (
                                        <div className="absolute top-full left-1/2 z-50 w-[640px] -translate-x-1/2 pt-3">
                                            <div className="overflow-hidden rounded-xl border border-stone-200/90 bg-[#FAF8F5]/98 p-5 shadow-2xl shadow-black/10 backdrop-blur-md dark:border-stone-800 dark:bg-[#161412]/98 dark:shadow-black/50">
                                                <div className="mb-3 flex items-center justify-between border-b border-stone-200/80 pb-2.5 dark:border-stone-800">
                                                    <span className="font-serif text-xs font-semibold tracking-[0.18em] text-[#916B29] uppercase dark:text-[#E6C580]">
                                                        Hotel Facilities
                                                    </span>
                                                    <Link
                                                        href="/suites"
                                                        onClick={() =>
                                                            setFacilitiesOpen(
                                                                false,
                                                            )
                                                        }
                                                        className="text-[11px] font-medium text-stone-500 transition-colors hover:text-[#916B29] dark:text-stone-400 dark:hover:text-[#E6C580]"
                                                    >
                                                        View All Suites &rarr;
                                                    </Link>
                                                </div>
                                                <div className="grid grid-cols-2 gap-2.5">
                                                    {HOTEL_FACILITIES.map(
                                                        (facility) => {
                                                            const Icon =
                                                                facility.icon;
                                                            const facilityActive =
                                                                isActive(
                                                                    facility.href,
                                                                );
                                                            return (
                                                                <Link
                                                                    key={
                                                                        facility.href
                                                                    }
                                                                    href={
                                                                        facility.href
                                                                    }
                                                                    onClick={() =>
                                                                        setFacilitiesOpen(
                                                                            false,
                                                                        )
                                                                    }
                                                                    className={cn(
                                                                        'group flex items-start gap-3 rounded-lg p-2.5 transition-colors',
                                                                        facilityActive
                                                                            ? 'bg-[#B5893D]/12 dark:bg-[#D4AD63]/15'
                                                                            : 'hover:bg-stone-200/50 dark:hover:bg-stone-800/60',
                                                                    )}
                                                                >
                                                                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#B5893D]/25 bg-[#B5893D]/10 text-[#916B29] transition-colors group-hover:border-[#B5893D]/50 dark:border-[#D4AD63]/25 dark:bg-[#D4AD63]/10 dark:text-[#E6C580]">
                                                                        <Icon className="h-4 w-4" />
                                                                    </span>
                                                                    <span className="min-w-0">
                                                                        <span
                                                                            className={cn(
                                                                                'block text-xs font-semibold tracking-wide',
                                                                                facilityActive
                                                                                    ? 'text-[#916B29] dark:text-[#E6C580]'
                                                                                    : 'text-stone-900 group-hover:text-[#916B29] dark:text-stone-100 dark:group-hover:text-[#E6C580]',
                                                                            )}
                                                                        >
                                                                            {
                                                                                facility.label
                                                                            }
                                                                        </span>
                                                                        <span className="mt-0.5 line-clamp-2 block text-[11px] leading-relaxed text-stone-500 dark:text-stone-400">
                                                                            {
                                                                                facility.description
                                                                            }
                                                                        </span>
                                                                    </span>
                                                                </Link>
                                                            );
                                                        },
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'relative text-[13px] font-medium tracking-wide whitespace-nowrap transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:bg-[#B5893D] after:transition-all after:duration-300 hover:after:w-full dark:after:bg-[#D4AD63]',
                                    active ? 'after:w-full' : 'after:w-0',
                                    isTransparent
                                        ? active
                                            ? 'text-white'
                                            : 'text-white/90 hover:text-white'
                                        : active
                                          ? 'text-[#916B29] dark:text-[#E6C580]'
                                          : 'text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white',
                                )}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Right Controls */}
                <div className="hidden items-center gap-2.5 lg:flex">
                    {/* Subtle Gemini Concierge Pill */}
                    <button
                        type="button"
                        onClick={() =>
                            window.dispatchEvent(
                                new CustomEvent('open-ai-concierge'),
                            )
                        }
                        className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all',
                            isTransparent
                                ? 'border-[#E6C580]/40 bg-black/25 text-[#F3D89B] backdrop-blur-sm hover:border-[#E6C580] hover:bg-black/40'
                                : 'border-[#B5893D]/30 bg-[#B5893D]/10 text-[#916B29] hover:bg-[#B5893D]/15 dark:border-[#D4AD63]/30 dark:bg-[#D4AD63]/10 dark:text-[#E6C580]',
                        )}
                    >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>AI Concierge</span>
                    </button>

                    <ThemeToggle transparentMode={isTransparent} />

                    {auth.user ? (
                        <div className="flex items-center gap-2">
                            {!isAdmin && (
                                <button
                                    type="button"
                                    onClick={() => setBookingsDrawerOpen(true)}
                                    className={cn(
                                        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all',
                                        isTransparent
                                            ? 'border-white/25 bg-white/10 text-white/90 hover:bg-white/20 hover:text-white'
                                            : bookingsDrawerOpen
                                              ? 'border-stone-900 bg-stone-900 text-white dark:border-[#D4AD63] dark:bg-[#D4AD63] dark:text-stone-950'
                                              : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900/60 dark:text-stone-300 dark:hover:bg-stone-800',
                                    )}
                                >
                                    <BookOpen className="h-3.5 w-3.5" />
                                    <span>My Bookings</span>
                                </button>
                            )}
                            <Link
                                href={dashboard()}
                                className={cn(
                                    'inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide whitespace-nowrap transition-all',
                                    isTransparent
                                        ? 'border-white/30 bg-white/15 text-white backdrop-blur-sm hover:bg-white hover:text-stone-900'
                                        : 'border-stone-900 bg-stone-900 text-white hover:bg-stone-800 dark:border-[#D4AD63] dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]',
                                )}
                            >
                                {isAdmin ? (
                                    <ShieldCheck className="h-3.5 w-3.5 text-[#E6C580] dark:text-stone-950" />
                                ) : (
                                    <UserIcon className="h-3.5 w-3.5" />
                                )}
                                <span>
                                    {isAdmin ? 'Admin Portal' : auth.user.name}
                                </span>
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-1.5">
                            <Link
                                href={login()}
                                className={cn(
                                    'rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide whitespace-nowrap transition-colors',
                                    isTransparent
                                        ? 'text-white/90 hover:bg-white/10 hover:text-white'
                                        : 'text-stone-700 hover:bg-stone-200/60 hover:text-stone-950 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white',
                                )}
                            >
                                Sign In
                            </Link>
                            <Link
                                href={register()}
                                className={cn(
                                    'rounded-full px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap transition-all',
                                    isTransparent
                                        ? 'bg-[#C9A050] text-stone-950 hover:bg-[#DFB96B]'
                                        : 'bg-stone-900 text-[#FAF8F5] hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]',
                                )}
                            >
                                Join GrandStay
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Controls */}
                <div className="flex items-center gap-2 lg:hidden">
                    <ThemeToggle transparentMode={isTransparent} />
                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        className={cn(
                            'inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors',
                            isTransparent
                                ? 'border-white/25 bg-white/10 text-white'
                                : 'border-stone-200 bg-white text-stone-800 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100',
                        )}
                    >
                        {mobileOpen ? (
                            <X className="h-4 w-4" />
                        ) : (
                            <Menu className="h-4 w-4" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Panel */}
            {mobileOpen && (
                <div className="border-t border-stone-200/80 bg-[#FAF8F5] px-4 py-5 shadow-lg lg:hidden dark:border-stone-800 dark:bg-[#141210]">
                    <nav className="flex flex-col space-y-2">
                        {NAV_LINKS.map((item) => (
                            <div key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={cn(
                                        'block rounded-md px-2 py-1.5 text-sm font-medium transition-colors',
                                        isActive(item.href)
                                            ? 'bg-[#B5893D]/10 text-[#916B29] dark:bg-[#D4AD63]/15 dark:text-[#E6C580]'
                                            : 'text-stone-800 hover:bg-stone-200/50 dark:text-stone-200 dark:hover:bg-stone-800',
                                    )}
                                >
                                    {item.label}
                                </Link>
                                {item.hasFacilitiesDropdown && (
                                    <div className="mt-1 ml-3 flex flex-col space-y-1 border-l border-stone-200 pl-3 dark:border-stone-800">
                                        <span className="px-2 pt-1 text-[10px] font-semibold tracking-[0.16em] text-stone-400 uppercase dark:text-stone-500">
                                            Hotel Facilities
                                        </span>
                                        {HOTEL_FACILITIES.map((facility) => {
                                            const Icon = facility.icon;
                                            return (
                                                <Link
                                                    key={facility.href}
                                                    href={facility.href}
                                                    onClick={() =>
                                                        setMobileOpen(false)
                                                    }
                                                    className={cn(
                                                        'inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-xs font-medium transition-colors',
                                                        isActive(facility.href)
                                                            ? 'bg-[#B5893D]/10 text-[#916B29] dark:bg-[#D4AD63]/15 dark:text-[#E6C580]'
                                                            : 'text-stone-600 hover:bg-stone-200/50 dark:text-stone-400 dark:hover:bg-stone-800',
                                                    )}
                                                >
                                                    <Icon className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                                                    <span>
                                                        {facility.label}
                                                    </span>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={() => {
                                setMobileOpen(false);
                                window.dispatchEvent(
                                    new CustomEvent('open-ai-concierge'),
                                );
                            }}
                            className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium text-[#916B29] dark:text-[#D4AD63]"
                        >
                            <Sparkles className="h-4 w-4" />
                            <span>24/7 Gemini AI Concierge</span>
                        </button>
                    </nav>

                    <div className="mt-4 flex flex-col gap-2 border-t border-stone-200 pt-4 dark:border-stone-800">
                        {auth.user ? (
                            <>
                                {!isAdmin && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMobileOpen(false);
                                            setBookingsDrawerOpen(true);
                                        }}
                                        className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-800 dark:border-stone-700 dark:text-stone-200"
                                    >
                                        <BookOpen className="h-3.5 w-3.5" />
                                        My Bookings
                                    </button>
                                )}
                                <Link
                                    href={dashboard()}
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white dark:bg-[#D4AD63] dark:text-stone-950"
                                >
                                    {isAdmin
                                        ? 'Open Admin Portal'
                                        : `Dashboard (${auth.user.name})`}
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="inline-flex items-center justify-center rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-800 dark:border-stone-700 dark:text-stone-200"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href={register()}
                                    className="inline-flex items-center justify-center rounded-full bg-[#B5893D] px-4 py-2.5 text-xs font-semibold text-white"
                                >
                                    Join GrandStay
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}

            {auth.user && !isAdmin && (
                <MyBookingsDrawer
                    open={bookingsDrawerOpen}
                    onOpenChange={setBookingsDrawerOpen}
                />
            )}
        </header>
    );
}
