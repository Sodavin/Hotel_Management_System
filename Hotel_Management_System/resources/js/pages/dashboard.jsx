import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    BedDouble,
    CalendarCheck2,
    CalendarClock,
    CheckCircle2,
    CreditCard,
    MapPin,
    Palette,
    ShieldCheck,
    Sparkles,
    UserCog,
} from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { dashboard } from '@/routes';

export default function Dashboard({
    stats = {
        total_bookings: 0,
        active_bookings: 0,
        completed_stays: 0,
        total_spent: 0,
    },
    recentBookings = [],
    upcoming = null,
}) {
    const { auth } = usePage().props;
    const user = auth?.user;

    const kpiCards = [
        {
            label: 'Total Bookings',
            value: stats.total_bookings,
            icon: CalendarCheck2,
            accent: 'text-[#916B29] dark:text-[#E6C580]',
            bg: 'bg-[#B5893D]/10 dark:bg-[#D4AD63]/10',
        },
        {
            label: 'Active Reservations',
            value: stats.active_bookings,
            icon: CalendarClock,
            accent: 'text-sky-700 dark:text-sky-300',
            bg: 'bg-sky-500/10',
        },
        {
            label: 'Completed Stays',
            value: stats.completed_stays,
            icon: CheckCircle2,
            accent: 'text-emerald-700 dark:text-emerald-300',
            bg: 'bg-emerald-500/10',
        },
        {
            label: 'Total Spent',
            value: `$${Number(stats.total_spent ?? 0).toFixed(2)}`,
            icon: CreditCard,
            accent: 'text-stone-900 dark:text-white',
            bg: 'bg-stone-500/10',
        },
    ];

    const accountLinks = [
        {
            title: 'Profile & Contact',
            description: 'Update your name, email address, or delete account',
            href: '/settings/profile',
            icon: UserCog,
        },
        {
            title: 'Security & Passkeys',
            description: 'Manage password, 2FA, and passkey sign-in',
            href: '/settings/security',
            icon: ShieldCheck,
        },
        {
            title: 'Appearance',
            description: 'Switch between light, dark, or system theme',
            href: '/settings/appearance',
            icon: Palette,
        },
        {
            title: '24/7 AI Concierge',
            description: 'Get suite recommendations and travel assistance',
            href: '/concierge',
            icon: Sparkles,
        },
    ];

    return (
        <>
            <Head title="Guest Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Welcome Header */}
                <div className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800 dark:bg-[#181613]">
                    <div>
                        <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            Guest Portal
                        </p>
                        <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl dark:text-white">
                            Welcome back, {user?.name ?? 'Guest'}
                        </h1>
                        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                            Manage your reservations, upcoming stays, and
                            account preferences in one place.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                            href="/my-bookings"
                            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
                        >
                            <CalendarCheck2 className="h-4 w-4 text-[#B5893D] dark:text-[#D4AD63]" />
                            My Bookings
                        </Link>
                        <Link
                            href="/suites"
                            className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                        >
                            <BedDouble className="h-4 w-4" />
                            Book a Suite
                        </Link>
                    </div>
                </div>

                {/* KPI Stats */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {kpiCards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={card.label}
                                className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-[#181613]"
                            >
                                <div>
                                    <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                                        {card.label}
                                    </p>
                                    <p className="mt-1 font-serif text-2xl font-semibold text-stone-900 dark:text-white">
                                        {card.value}
                                    </p>
                                </div>
                                <div
                                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.bg} ${card.accent}`}
                                >
                                    <Icon className="h-5 w-5" />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Upcoming Stay Spotlight */}
                {upcoming && (
                    <div className="overflow-hidden rounded-2xl border border-[#B5893D]/35 bg-gradient-to-r from-[#B5893D]/10 via-white to-white p-5 dark:border-[#D4AD63]/30 dark:from-[#D4AD63]/10 dark:via-[#181613] dark:to-[#181613]">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-4">
                                {upcoming.image_path && (
                                    <img
                                        src={
                                            upcoming.image_path.startsWith(
                                                'http',
                                            ) ||
                                            upcoming.image_path.startsWith('/')
                                                ? upcoming.image_path
                                                : `/storage/${upcoming.image_path}`
                                        }
                                        alt={upcoming.room_name}
                                        className="hidden h-20 w-28 rounded-xl object-cover sm:block"
                                    />
                                )}
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10.5px] font-semibold tracking-[0.18em] text-[#916B29] uppercase dark:text-[#E6C580]">
                                            Upcoming Stay
                                        </span>
                                        <StatusBadge
                                            value={upcoming.booking_status}
                                        />
                                        {upcoming.days_until >= 0 && (
                                            <span className="rounded-full bg-stone-900 px-2 py-0.5 text-[10px] font-medium text-white dark:bg-[#D4AD63] dark:text-stone-950">
                                                {upcoming.days_until === 0
                                                    ? 'Check-in Today'
                                                    : `In ${upcoming.days_until} day${upcoming.days_until !== 1 ? 's' : ''}`}
                                            </span>
                                        )}
                                    </div>
                                    <h2 className="mt-1 font-serif text-xl font-semibold text-stone-900 dark:text-white">
                                        {upcoming.room_number} —{' '}
                                        {upcoming.room_name}
                                    </h2>
                                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-stone-600 dark:text-stone-400">
                                        <span className="inline-flex items-center gap-1">
                                            <MapPin className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                                            {upcoming.destination}
                                        </span>
                                        <span>·</span>
                                        <span>
                                            {upcoming.check_in_date} →{' '}
                                            {upcoming.check_out_date} (
                                            {upcoming.total_nights} nights)
                                        </span>
                                        <span>·</span>
                                        <span className="font-mono font-semibold text-[#916B29] dark:text-[#E6C580]">
                                            {upcoming.booking_ref}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <Link
                                href="/my-bookings"
                                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#B5893D]/40 bg-[#B5893D]/15 px-3.5 py-2 text-xs font-semibold text-[#916B29] transition-colors hover:bg-[#B5893D]/25 dark:border-[#D4AD63]/40 dark:text-[#E6C580]"
                            >
                                Manage Stay
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    </div>
                )}

                {/* Main Content Grid: Recent Bookings + Account & Services */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Recent Bookings */}
                    <div className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5 lg:col-span-2 dark:border-stone-800 dark:bg-[#181613]">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h2 className="font-serif text-lg font-semibold text-stone-900 dark:text-white">
                                    Recent Bookings
                                </h2>
                                <p className="text-xs text-stone-500 dark:text-stone-400">
                                    Your latest suite reservations
                                </p>
                            </div>
                            <Link
                                href="/my-bookings"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#916B29] hover:underline dark:text-[#E6C580]"
                            >
                                View All
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>

                        {recentBookings.length === 0 ? (
                            <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-stone-200 py-12 text-center dark:border-stone-800">
                                <CalendarCheck2 className="mb-2 h-8 w-8 text-stone-300 dark:text-stone-600" />
                                <p className="text-sm font-medium text-stone-600 dark:text-stone-300">
                                    No bookings yet
                                </p>
                                <p className="mt-1 text-xs text-stone-400">
                                    Explore our suites and book your first stay.
                                </p>
                                <Link
                                    href="/suites"
                                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950"
                                >
                                    Browse Suites
                                </Link>
                            </div>
                        ) : (
                            <div className="divide-y divide-stone-100 dark:divide-stone-800">
                                {recentBookings.map((b) => (
                                    <Link
                                        key={b.id}
                                        href="/my-bookings"
                                        className="flex flex-wrap items-center justify-between gap-3 py-3 transition-colors hover:bg-stone-50/70 sm:px-2 dark:hover:bg-stone-900/40"
                                    >
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="font-mono text-xs font-semibold text-[#916B29] dark:text-[#E6C580]">
                                                    {b.booking_ref}
                                                </span>
                                                <span className="text-xs font-semibold text-stone-900 dark:text-white">
                                                    {b.room_name}
                                                </span>
                                            </div>
                                            <div className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                                                {b.destination} ·{' '}
                                                {b.check_in_date} →{' '}
                                                {b.check_out_date} (
                                                {b.total_nights}n)
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="font-mono text-xs font-semibold text-stone-900 dark:text-white">
                                                ${b.total_amount.toFixed(2)}
                                            </span>
                                            <StatusBadge
                                                value={b.booking_status}
                                            />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Account & Quick Management */}
                    <div className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#181613]">
                        <div>
                            <h2 className="font-serif text-lg font-semibold text-stone-900 dark:text-white">
                                Account & Services
                            </h2>
                            <p className="text-xs text-stone-500 dark:text-stone-400">
                                {user?.email}
                            </p>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            {accountLinks.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className="group flex items-start gap-3 rounded-xl border border-stone-200/80 p-3 transition-colors hover:border-[#B5893D]/40 hover:bg-stone-50 dark:border-stone-800 dark:hover:border-[#D4AD63]/40 dark:hover:bg-stone-900/40"
                                    >
                                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B5893D]/10 text-[#916B29] dark:bg-[#D4AD63]/10 dark:text-[#E6C580]">
                                            <Icon className="h-4 w-4" />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-xs font-semibold text-stone-900 group-hover:text-[#916B29] dark:text-white dark:group-hover:text-[#E6C580]">
                                                {item.title}
                                            </span>
                                            <span className="mt-0.5 block text-[11px] text-stone-500 dark:text-stone-400">
                                                {item.description}
                                            </span>
                                        </span>
                                        <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#916B29] dark:group-hover:text-[#E6C580]" />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
