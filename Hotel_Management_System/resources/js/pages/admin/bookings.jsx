import { Head, Link, router, usePage } from '@inertiajs/react';
import { CalendarCheck2, CalendarRange, MapPin, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { Dropdown } from '@/components/hotel/dropdown';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

const BOOKING_STATUSES = [
    'Pending',
    'Confirmed',
    'Checked-In',
    'Checked-Out',
    'Cancelled',
];

export default function AdminBookings({
    bookings = [],
    destinations = [],
    filters,
}) {
    const { adminBranch = 'all' } = usePage().props;
    const [search, setSearch] = useState(filters.q || '');
    const [selectedBooking, setSelectedBooking] = useState(null);

    const statusFilterOptions = [
        { value: 'all', label: 'All Statuses' },
        ...BOOKING_STATUSES.map((s) => ({ value: s, label: s })),
    ];

    const statusRowOptions = BOOKING_STATUSES.map((s) => ({
        value: s,
        label: s,
    }));

    const destinationOptions = useMemo(
        () => [
            { value: 'all', label: 'All Branches' },
            ...destinations.map((d) => ({ value: d, label: d })),
        ],
        [destinations],
    );

    const applyFilters = (overrides) => {
        router.get(
            '/admin/bookings',
            { ...filters, q: search, ...overrides },
            { preserveScroll: true, preserveState: true },
        );
    };

    const handleStatusChange = (bookingId, status) => {
        router.patch(
            `/admin/bookings/${bookingId}/status`,
            { booking_status: status },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setSelectedBooking((prev) =>
                        prev && prev.id === bookingId
                            ? { ...prev, booking_status: status }
                            : prev,
                    );
                },
            },
        );
    };

    return (
        <>
            <Head title="Bookings" />
            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            Reservations
                        </p>
                        <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                            Guest Bookings ({bookings.length})
                        </h1>
                    </div>
                    <Link
                        href="/admin/calendar"
                        className="inline-flex items-center gap-2 rounded-lg border border-[#B5893D]/40 bg-[#B5893D]/10 px-3.5 py-2 text-xs font-semibold text-[#916B29] hover:bg-[#B5893D]/20 dark:text-[#E6C580]"
                    >
                        <CalendarRange className="h-4 w-4" />
                        Open Timeline View
                    </Link>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-[#181613]">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            applyFilters({});
                        }}
                        className="relative flex min-w-56 flex-1 items-center"
                    >
                        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-stone-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search booking ref, guest name, email, room #..."
                            className="h-9 w-full rounded-lg border border-stone-200 bg-white pr-3 pl-9 text-xs text-stone-900 outline-none focus:border-[#B5893D] dark:border-stone-700 dark:bg-[#141210] dark:text-stone-100"
                        />
                    </form>

                    <div className="w-40">
                        <Dropdown
                            value={filters.status}
                            onChange={(val) => applyFilters({ status: val })}
                            options={statusFilterOptions}
                            className="h-9"
                        />
                    </div>

                    <div className="w-44">
                        <Dropdown
                            value={
                                adminBranch !== 'all'
                                    ? adminBranch
                                    : filters.destination
                            }
                            onChange={(val) =>
                                router.post(
                                    '/admin/branch',
                                    { branch: val },
                                    { preserveScroll: true },
                                )
                            }
                            options={destinationOptions}
                            icon={<MapPin className="h-3.5 w-3.5" />}
                            className="h-9"
                        />
                    </div>
                </div>

                {/* Bookings Table */}
                <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-[#181613]">
                    <table className="w-full text-left text-[11px]">
                        <thead>
                            <tr className="border-b border-stone-200 bg-stone-50/70 text-[10.5px] text-stone-500 dark:border-stone-800 dark:bg-[#141210] dark:text-stone-400">
                                <th className="px-3 py-2.5 font-medium whitespace-nowrap">
                                    Booking Ref
                                </th>
                                <th className="px-3 py-2.5 font-medium">
                                    Guest
                                </th>
                                <th className="px-3 py-2.5 font-medium">
                                    Room
                                </th>
                                <th className="px-3 py-2.5 font-medium whitespace-nowrap">
                                    Stay
                                </th>
                                <th className="px-3 py-2.5 font-medium whitespace-nowrap">
                                    Amount
                                </th>
                                <th className="px-3 py-2.5 font-medium whitespace-nowrap">
                                    Payment
                                </th>
                                <th className="px-3 py-2.5 font-medium whitespace-nowrap">
                                    Status
                                </th>
                                <th className="px-3 py-2.5 text-right font-medium whitespace-nowrap">
                                    Update
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                            {bookings.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={8}
                                        className="py-12 text-center text-xs text-stone-400"
                                    >
                                        <CalendarCheck2 className="mx-auto mb-2 h-6 w-6 opacity-50" />
                                        No bookings match the current filters.
                                    </td>
                                </tr>
                            ) : (
                                bookings.map((b) => (
                                    <tr
                                        key={b.id}
                                        className="hover:bg-stone-50/60 dark:hover:bg-stone-900/30"
                                    >
                                        <td className="px-3 py-2 whitespace-nowrap">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setSelectedBooking(b)
                                                }
                                                className="font-mono text-[11px] font-semibold text-[#916B29] hover:underline dark:text-[#E6C580]"
                                            >
                                                {b.booking_ref}
                                            </button>
                                        </td>
                                        <td className="px-3 py-2">
                                            <div className="text-[11px] font-medium whitespace-nowrap text-stone-900 dark:text-stone-100">
                                                {b.guest_name}
                                            </div>
                                            <div className="max-w-[150px] truncate text-[10.5px] text-stone-500">
                                                {b.guest_email}
                                            </div>
                                        </td>
                                        <td className="px-3 py-2 whitespace-nowrap">
                                            <div className="font-mono text-[11px] font-semibold text-[#B5893D] dark:text-[#E6C580]">
                                                {b.room_number}
                                            </div>
                                            <div className="max-w-[160px] truncate text-[10.5px] text-stone-600 dark:text-stone-400">
                                                {b.room_type} · {b.destination}
                                            </div>
                                        </td>
                                        <td className="px-3 py-2 whitespace-nowrap text-stone-700 dark:text-stone-300">
                                            <div className="text-[11px]">
                                                {b.check_in_date} →{' '}
                                                {b.check_out_date}
                                            </div>
                                            <div className="text-[10.5px] text-stone-500">
                                                {b.total_nights}n ·{' '}
                                                {b.adults_count}A
                                                {b.children_count > 0
                                                    ? ` ${b.children_count}C`
                                                    : ''}
                                            </div>
                                        </td>
                                        <td className="px-3 py-2 font-mono font-semibold whitespace-nowrap text-stone-900 dark:text-white">
                                            ${b.total_amount.toFixed(2)}
                                        </td>
                                        <td className="px-3 py-2 whitespace-nowrap">
                                            <StatusBadge
                                                value={
                                                    b.payment?.payment_status ??
                                                    'Pending'
                                                }
                                            />
                                        </td>
                                        <td className="px-3 py-2 whitespace-nowrap">
                                            <StatusBadge
                                                value={b.booking_status}
                                            />
                                        </td>
                                        <td className="px-3 py-2 text-right whitespace-nowrap">
                                            <div className="ml-auto w-28">
                                                <Dropdown
                                                    value={b.booking_status}
                                                    onChange={(val) =>
                                                        handleStatusChange(
                                                            b.id,
                                                            val,
                                                        )
                                                    }
                                                    options={statusRowOptions}
                                                    className="h-7 text-[11px]"
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Dialog
                open={Boolean(selectedBooking)}
                onOpenChange={(open) => !open && setSelectedBooking(null)}
            >
                <DialogContent className="sm:max-w-md">
                    {selectedBooking && (
                        <>
                            <DialogHeader>
                                <div className="flex items-center justify-between pr-6">
                                    <DialogTitle className="font-serif text-xl">
                                        {selectedBooking.booking_ref}
                                    </DialogTitle>
                                    <StatusBadge
                                        value={selectedBooking.booking_status}
                                    />
                                </div>
                            </DialogHeader>
                            <div className="space-y-3 text-xs">
                                <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                                    <div className="font-semibold text-stone-900 dark:text-white">
                                        {selectedBooking.guest_name}
                                    </div>
                                    <div className="mt-1 text-stone-500">
                                        {selectedBooking.guest_email}
                                        {selectedBooking.guest_phone
                                            ? ` · ${selectedBooking.guest_phone}`
                                            : ''}
                                    </div>
                                </div>
                                <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                                    <div className="font-medium text-stone-900 dark:text-white">
                                        {selectedBooking.room_number} —{' '}
                                        {selectedBooking.room_name}
                                    </div>
                                    <div className="mt-1 text-stone-500">
                                        {selectedBooking.destination} ·{' '}
                                        {selectedBooking.check_in_date} →{' '}
                                        {selectedBooking.check_out_date} (
                                        {selectedBooking.total_nights} nights)
                                    </div>
                                </div>
                                {selectedBooking.special_requests && (
                                    <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                                        <div className="font-medium text-stone-500">
                                            Special Requests
                                        </div>
                                        <p className="mt-1 text-stone-700 dark:text-stone-300">
                                            {selectedBooking.special_requests}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminBookings.layout = {
    breadcrumbs: [
        { title: 'Admin Overview', href: '/admin' },
        { title: 'Bookings', href: '/admin/bookings' },
    ],
};
