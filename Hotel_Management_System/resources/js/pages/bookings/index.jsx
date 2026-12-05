import { Head, Link, router } from '@inertiajs/react';
import {
    CalendarCheck2,
    CalendarDays,
    MapPin,
    ReceiptText,
} from 'lucide-react';
import { useState } from 'react';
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

const statusOptions = [
    { value: 'all', label: 'All Bookings' },
    ...BOOKING_STATUSES.map((s) => ({ value: s, label: s })),
];

export default function MyBookings({ bookings = [], filters }) {
    const [selected, setSelected] = useState(null);

    const applyStatus = (status) => {
        router.get(
            '/my-bookings',
            { status },
            { preserveScroll: true, preserveState: true },
        );
    };

    return (
        <>
            <Head title="My Bookings" />

            {/* Page wrapper — hotel theme, full-page */}
            <div className="min-h-screen bg-[#FAF8F5] pt-24 pb-16 dark:bg-[#0E0C0A]">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                Guest Account
                            </p>
                            <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                                My Bookings
                            </h1>
                            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                                {bookings.length} reservation
                                {bookings.length !== 1 ? 's' : ''} found
                            </p>
                        </div>

                        {/* Status filter */}
                        <div className="w-44">
                            <Dropdown
                                value={filters.status}
                                onChange={applyStatus}
                                options={statusOptions}
                                className="h-9"
                            />
                        </div>
                    </div>

                    {/* Booking cards */}
                    {bookings.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white py-20 text-center dark:border-stone-700 dark:bg-[#181613]">
                            <CalendarCheck2 className="mb-3 h-10 w-10 text-stone-300 dark:text-stone-600" />
                            <p className="font-serif text-lg font-medium text-stone-500 dark:text-stone-400">
                                No bookings yet
                            </p>
                            <p className="mt-1 text-sm text-stone-400 dark:text-stone-500">
                                Your reservations will appear here once you book
                                a suite.
                            </p>
                            <Link
                                href="/suites"
                                className="mt-5 inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                            >
                                Browse Suites
                            </Link>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4">
                            {bookings.map((b) => (
                                <button
                                    key={b.id}
                                    type="button"
                                    onClick={() => setSelected(b)}
                                    className="group w-full overflow-hidden rounded-2xl border border-stone-200 bg-white text-left transition-shadow hover:shadow-md dark:border-stone-800 dark:bg-[#181613]"
                                >
                                    <div className="flex gap-0">
                                        {/* Room image */}
                                        {b.image_path && (
                                            <div className="hidden w-36 shrink-0 sm:block">
                                                <img
                                                    src={
                                                        b.image_path.startsWith(
                                                            'http',
                                                        ) ||
                                                        b.image_path.startsWith(
                                                            '/',
                                                        )
                                                            ? b.image_path
                                                            : `/storage/${b.image_path}`
                                                    }
                                                    alt={b.room_name}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        )}

                                        {/* Info */}
                                        <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
                                            {/* Top row */}
                                            <div className="flex flex-wrap items-start justify-between gap-2">
                                                <div>
                                                    <span className="font-mono text-xs font-semibold text-[#916B29] dark:text-[#E6C580]">
                                                        {b.booking_ref}
                                                    </span>
                                                    <h2 className="mt-0.5 text-sm font-semibold text-stone-900 dark:text-white">
                                                        {b.room_name}
                                                    </h2>
                                                    <div className="mt-0.5 flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400">
                                                        <MapPin className="h-3 w-3" />
                                                        {b.destination} ·{' '}
                                                        {b.room_type}
                                                    </div>
                                                </div>
                                                <div className="flex flex-col items-end gap-1.5">
                                                    <StatusBadge
                                                        value={b.booking_status}
                                                    />
                                                    {b.payment && (
                                                        <StatusBadge
                                                            value={
                                                                b.payment
                                                                    .payment_status
                                                            }
                                                        />
                                                    )}
                                                </div>
                                            </div>

                                            {/* Stay info */}
                                            <div className="flex flex-wrap gap-4 border-t border-stone-100 pt-3 text-xs text-stone-600 dark:border-stone-800 dark:text-stone-400">
                                                <div className="flex items-center gap-1.5">
                                                    <CalendarDays className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                                                    <span>
                                                        {b.check_in_date} →{' '}
                                                        {b.check_out_date}
                                                    </span>
                                                    <span className="text-stone-400">
                                                        ·
                                                    </span>
                                                    <span>
                                                        {b.total_nights} night
                                                        {b.total_nights !== 1
                                                            ? 's'
                                                            : ''}
                                                    </span>
                                                </div>
                                                <div className="ml-auto flex items-center gap-1 font-mono font-semibold text-stone-900 dark:text-white">
                                                    <ReceiptText className="h-3.5 w-3.5 text-stone-400" />
                                                    ${b.total_amount.toFixed(2)}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Detail dialog */}
            <Dialog
                open={Boolean(selected)}
                onOpenChange={(open) => !open && setSelected(null)}
            >
                <DialogContent className="sm:max-w-md">
                    {selected && (
                        <>
                            <DialogHeader>
                                <div className="flex items-center justify-between pr-6">
                                    <DialogTitle className="font-serif text-xl">
                                        {selected.booking_ref}
                                    </DialogTitle>
                                    <StatusBadge
                                        value={selected.booking_status}
                                    />
                                </div>
                            </DialogHeader>

                            <div className="space-y-3 text-xs">
                                {/* Room */}
                                <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                                    <div className="font-semibold text-stone-900 dark:text-white">
                                        {selected.room_number} —{' '}
                                        {selected.room_name}
                                    </div>
                                    <div className="mt-1 text-stone-500">
                                        {selected.destination} ·{' '}
                                        {selected.room_type}
                                    </div>
                                </div>

                                {/* Stay */}
                                <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                                    <div className="font-medium text-stone-500">
                                        Stay Details
                                    </div>
                                    <div className="mt-1 text-stone-800 dark:text-stone-200">
                                        {selected.check_in_date} →{' '}
                                        {selected.check_out_date} (
                                        {selected.total_nights} nights)
                                    </div>
                                    <div className="mt-0.5 text-stone-500">
                                        {selected.adults_count} adult
                                        {selected.adults_count !== 1 ? 's' : ''}
                                        {selected.children_count > 0
                                            ? `, ${selected.children_count} child${selected.children_count !== 1 ? 'ren' : ''}`
                                            : ''}
                                    </div>
                                </div>

                                {/* Payment */}
                                {selected.payment ? (
                                    <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                                        <div className="flex items-center justify-between">
                                            <span className="font-medium text-stone-500">
                                                Payment
                                            </span>
                                            <StatusBadge
                                                value={
                                                    selected.payment
                                                        .payment_status
                                                }
                                            />
                                        </div>
                                        <div className="mt-1 text-stone-800 dark:text-stone-200">
                                            $
                                            {selected.payment.amount_paid.toFixed(
                                                2,
                                            )}{' '}
                                            via{' '}
                                            {selected.payment.payment_method}
                                        </div>
                                        {selected.payment.transaction_ref && (
                                            <div className="mt-0.5 font-mono text-stone-400">
                                                {
                                                    selected.payment
                                                        .transaction_ref
                                                }
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                                        <span className="font-medium text-stone-500">
                                            Payment
                                        </span>
                                        <div className="mt-1 text-stone-400">
                                            No payment recorded yet.
                                        </div>
                                    </div>
                                )}

                                {/* Total */}
                                <div className="flex items-center justify-between rounded-xl border border-[#B5893D]/30 bg-[#B5893D]/8 px-3 py-2.5 dark:border-[#D4AD63]/30 dark:bg-[#D4AD63]/8">
                                    <span className="font-medium text-stone-700 dark:text-stone-300">
                                        Total Amount
                                    </span>
                                    <span className="font-mono font-bold text-stone-900 dark:text-white">
                                        ${selected.total_amount.toFixed(2)}
                                    </span>
                                </div>

                                {/* Special requests */}
                                {selected.special_requests && (
                                    <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                                        <div className="font-medium text-stone-500">
                                            Special Requests
                                        </div>
                                        <p className="mt-1 text-stone-700 dark:text-stone-300">
                                            {selected.special_requests}
                                        </p>
                                    </div>
                                )}

                                {/* Actions */}
                                <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                                    <Link
                                        href={`/bookings/${selected.id}/receipt`}
                                        className="flex-1 rounded-lg border border-[#B5893D]/40 bg-[#B5893D]/10 px-3 py-2 text-center text-xs font-semibold text-[#916B29] transition-colors hover:bg-[#B5893D]/20 dark:border-[#D4AD63]/40 dark:text-[#E6C580]"
                                    >
                                        View Official Receipt
                                    </Link>
                                    {(selected.booking_status === 'Pending' ||
                                        selected.booking_status ===
                                            'Confirmed') && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                router.patch(
                                                    `/my-bookings/${selected.id}/cancel`,
                                                    {},
                                                    {
                                                        preserveScroll: true,
                                                        onSuccess: () =>
                                                            setSelected(
                                                                (prev) =>
                                                                    prev
                                                                        ? {
                                                                              ...prev,
                                                                              booking_status:
                                                                                  'Cancelled',
                                                                          }
                                                                        : null,
                                                            ),
                                                    },
                                                );
                                            }}
                                            className="flex-1 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-500/20 dark:text-rose-300"
                                        >
                                            Cancel Reservation
                                        </button>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
