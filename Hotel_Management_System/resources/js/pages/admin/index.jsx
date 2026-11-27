import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowUpRight,
    BedDouble,
    CalendarCheck2,
    CalendarRange,
    Check,
    DollarSign,
    MapPin,
    Star,
} from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';

export default function AdminDashboard({
    kpis,
    destinationStats = [],
    recentBookings = [],
    pendingReviews = [],
}) {
    const { adminBranch = 'all' } = usePage().props;

    const handleQuickReviewToggle = (reviewId) => {
        router.patch(
            `/admin/reviews/${reviewId}/approve`,
            {},
            { preserveScroll: true },
        );
    };

    const handleBranchSelect = (branch) => {
        router.post('/admin/branch', { branch }, { preserveScroll: true });
    };

    const cards = [
        {
            label: 'Collected Revenue',
            value: `$${kpis.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            sub: `$${kpis.pendingPayments.toFixed(0)} pending`,
            icon: DollarSign,
            href: '/admin/payments',
        },
        {
            label: 'Active Bookings',
            value: kpis.activeBookings,
            sub: `${kpis.checkedInToday} checked-in · ${kpis.totalBookings} total`,
            icon: CalendarCheck2,
            href: '/admin/bookings',
        },
        {
            label: 'Rooms & Suites',
            value: `${kpis.availableRooms}/${kpis.totalRooms}`,
            sub: `${kpis.roomCategoryCount} rooms · ${kpis.suiteCategoryCount} suites`,
            icon: BedDouble,
            href: '/admin/rooms',
        },
        {
            label: 'Guest Rating',
            value: kpis.avgRating.toFixed(1),
            sub:
                kpis.pendingReviewsCount > 0
                    ? `${kpis.pendingReviewsCount} pending approval`
                    : `${kpis.totalGuests} registered guests`,
            icon: Star,
            href: '/admin/reviews',
        },
    ];

    return (
        <>
            <Head title="Admin Overview" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            GrandStay Operations
                        </p>
                        <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                            {adminBranch === 'all'
                                ? 'Hotel Overview'
                                : `${adminBranch} Branch`}
                        </h1>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Link
                            href="/admin/calendar"
                            className="inline-flex items-center gap-2 rounded-lg border border-[#B5893D]/40 bg-[#B5893D]/10 px-3.5 py-2 text-xs font-semibold text-[#916B29] transition-colors hover:bg-[#B5893D]/20 dark:text-[#E6C580]"
                        >
                            <CalendarRange className="h-4 w-4" />
                            Room Timeline
                        </Link>
                        <Link
                            href="/admin/rooms"
                            className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                        >
                            <BedDouble className="h-4 w-4" />
                            Manage Inventory
                        </Link>
                    </div>
                </div>

                {/* KPI Grid */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {cards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <Link
                                key={card.label}
                                href={card.href}
                                className="group rounded-2xl border border-stone-200 bg-white p-5 transition-all hover:border-[#B5893D]/50 hover:shadow-sm dark:border-stone-800 dark:bg-[#181613]"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                                        {card.label}
                                    </span>
                                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#B5893D]/10 text-[#B5893D] dark:text-[#D4AD63]">
                                        <Icon className="h-4 w-4" />
                                    </span>
                                </div>
                                <div className="mt-3 font-mono text-2xl font-semibold text-stone-900 dark:text-white">
                                    {card.value}
                                </div>
                                <div className="mt-1 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                                    <span>{card.sub}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Destination Breakdown & Recent Bookings */}
                <div className="grid gap-6 lg:grid-cols-5">
                    {/* Destination Portfolio */}
                    <div className="rounded-2xl border border-stone-200 bg-white p-5 lg:col-span-2 dark:border-stone-800 dark:bg-[#181613]">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-white">
                                    Destinations
                                </h2>
                                <p className="text-xs text-stone-500 dark:text-stone-400">
                                    Inventory &amp; revenue by property
                                </p>
                            </div>
                            <MapPin className="h-4 w-4 text-[#B5893D]" />
                        </div>

                        <div className="mt-4 divide-y divide-stone-100 dark:divide-stone-800">
                            {destinationStats.map((dest) => {
                                const isActive =
                                    adminBranch === dest.destination;
                                return (
                                    <div
                                        key={dest.destination}
                                        className={`flex items-center justify-between py-3 text-sm ${
                                            isActive
                                                ? '-mx-2 rounded-lg bg-[#B5893D]/10 px-2'
                                                : ''
                                        }`}
                                    >
                                        <div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleBranchSelect(
                                                        isActive
                                                            ? 'all'
                                                            : dest.destination,
                                                    )
                                                }
                                                className="font-medium text-stone-900 hover:text-[#B5893D] dark:text-stone-100 dark:hover:text-[#E6C580]"
                                            >
                                                {dest.destination}
                                            </button>
                                            <p className="text-xs text-stone-500 dark:text-stone-400">
                                                {dest.standard_rooms_count}{' '}
                                                rooms · {dest.suites_count}{' '}
                                                suites · $
                                                {dest.min_price.toFixed(0)}–$
                                                {dest.max_price.toFixed(0)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-mono text-xs font-semibold text-stone-900 dark:text-white">
                                                ${dest.revenue.toFixed(0)}
                                            </div>
                                            <div className="text-[11px] text-stone-500 dark:text-stone-400">
                                                {dest.bookings_count}{' '}
                                                {dest.bookings_count === 1
                                                    ? 'booking'
                                                    : 'bookings'}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Recent Bookings */}
                    <div className="rounded-2xl border border-stone-200 bg-white p-5 lg:col-span-3 dark:border-stone-800 dark:bg-[#181613]">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-white">
                                    Recent Bookings
                                </h2>
                                <p className="text-xs text-stone-500 dark:text-stone-400">
                                    Latest reservations across all destinations
                                </p>
                            </div>
                            <Link
                                href="/admin/bookings"
                                className="text-xs font-semibold text-[#B5893D] hover:underline dark:text-[#E6C580]"
                            >
                                View all
                            </Link>
                        </div>

                        <div className="mt-4 overflow-x-auto">
                            <table className="w-full text-left text-xs">
                                <thead>
                                    <tr className="border-b border-stone-200 text-stone-500 dark:border-stone-800 dark:text-stone-400">
                                        <th className="pb-2.5 font-medium">
                                            Ref / Guest
                                        </th>
                                        <th className="pb-2.5 font-medium">
                                            Room
                                        </th>
                                        <th className="pb-2.5 font-medium">
                                            Dates
                                        </th>
                                        <th className="pb-2.5 font-medium">
                                            Amount
                                        </th>
                                        <th className="pb-2.5 font-medium">
                                            Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                                    {recentBookings.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={5}
                                                className="py-8 text-center text-stone-400"
                                            >
                                                No bookings recorded yet.
                                            </td>
                                        </tr>
                                    ) : (
                                        recentBookings.map((booking) => (
                                            <tr key={booking.id}>
                                                <td className="py-3 pr-3">
                                                    <div className="font-mono text-[11px] font-semibold text-[#916B29] dark:text-[#E6C580]">
                                                        {booking.booking_ref}
                                                    </div>
                                                    <div className="font-medium text-stone-900 dark:text-stone-100">
                                                        {booking.guest_name}
                                                    </div>
                                                </td>
                                                <td className="py-3 pr-3">
                                                    <div className="font-medium text-stone-800 dark:text-stone-200">
                                                        {booking.room_number}
                                                    </div>
                                                    <div className="text-[11px] text-stone-500">
                                                        {booking.destination}
                                                    </div>
                                                </td>
                                                <td className="py-3 pr-3 whitespace-nowrap text-stone-600 dark:text-stone-300">
                                                    {booking.check_in_date} →{' '}
                                                    {booking.check_out_date}
                                                </td>
                                                <td className="py-3 pr-3 font-mono font-semibold text-stone-900 dark:text-white">
                                                    $
                                                    {booking.total_amount.toFixed(
                                                        0,
                                                    )}
                                                </td>
                                                <td className="py-3">
                                                    <StatusBadge
                                                        value={
                                                            booking.booking_status
                                                        }
                                                    />
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Guest Reviews Moderation */}
                <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#181613]">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-white">
                                Recent Guest Reviews
                            </h2>
                            <p className="text-xs text-stone-500 dark:text-stone-400">
                                Approve or hide testimonials shown on the public
                                site
                            </p>
                        </div>
                        <Link
                            href="/admin/reviews"
                            className="text-xs font-semibold text-[#B5893D] hover:underline dark:text-[#E6C580]"
                        >
                            Manage reviews
                        </Link>
                    </div>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                        {pendingReviews.map((rev) => (
                            <div
                                key={rev.id}
                                className="flex flex-col justify-between rounded-xl border border-stone-200/80 p-4 dark:border-stone-800"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="font-medium text-stone-900 dark:text-white">
                                            {rev.guest_name}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B5893D]">
                                                <Star className="h-3.5 w-3.5 fill-current" />
                                                {rev.rating}
                                            </span>
                                            <StatusBadge
                                                value={
                                                    rev.is_approved
                                                        ? 'Approved'
                                                        : 'Hidden'
                                                }
                                            />
                                        </div>
                                    </div>
                                    <p className="mt-1 text-[11px] text-stone-500">
                                        {rev.room_name} · {rev.destination} ·{' '}
                                        {rev.created_at}
                                    </p>
                                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-stone-600 dark:text-stone-300">
                                        &ldquo;{rev.comment}&rdquo;
                                    </p>
                                </div>
                                <div className="mt-3 flex justify-end">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleQuickReviewToggle(rev.id)
                                        }
                                        className="inline-flex items-center gap-1 rounded-md border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                                    >
                                        <Check className="h-3.5 w-3.5" />
                                        {rev.is_approved
                                            ? 'Hide Review'
                                            : 'Approve'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [{ title: 'Admin Overview', href: '/admin' }],
};
