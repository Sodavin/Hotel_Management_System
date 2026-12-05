import { Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    CalendarCheck2,
    CalendarDays,
    CreditCard,
    Loader2,
    MapPin,
    ReceiptText,
    Sparkles,
    Users,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';

function resolveImage(path) {
    if (!path) return null;
    return path.startsWith('http') || path.startsWith('/')
        ? path
        : `/storage/${path}`;
}

export function MyBookingsDrawer({ open, onOpenChange }) {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState(null);
    const [cancelling, setCancelling] = useState(false);

    const fetchBookings = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch('/my-bookings/drawer', {
                headers: { Accept: 'application/json' },
            });
            if (res.ok) {
                const data = await res.json();
                const list = Array.isArray(data.bookings) ? data.bookings : [];
                setBookings(list);
                setSelected((prev) =>
                    prev ? (list.find((b) => b.id === prev.id) ?? null) : null,
                );
            }
        } catch {
            // Keep existing state on network error
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!open) return;
        const timer = setTimeout(() => {
            setSelected(null);
            fetchBookings();
        }, 0);
        return () => clearTimeout(timer);
    }, [open, fetchBookings]);

    const handleCancel = (bookingId) => {
        setCancelling(true);
        router.patch(
            `/my-bookings/${bookingId}/cancel`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    fetchBookings();
                },
                onFinish: () => setCancelling(false),
            },
        );
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="right"
                className="flex w-full flex-col gap-0 border-stone-200 bg-[#FAF8F5] p-0 sm:max-w-md dark:border-stone-800 dark:bg-[#141210]"
            >
                {/* Header */}
                <SheetHeader className="border-b border-stone-200/80 bg-white px-5 py-4 pr-12 dark:border-stone-800 dark:bg-[#181613]">
                    {selected ? (
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setSelected(null)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#916B29] hover:underline dark:text-[#E6C580]"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" />
                                All Bookings
                            </button>
                        </div>
                    ) : (
                        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            Guest Reservations
                        </p>
                    )}
                    <SheetTitle className="font-serif text-xl font-semibold text-stone-900 dark:text-white">
                        {selected ? selected.booking_ref : 'My Bookings'}
                    </SheetTitle>
                    <SheetDescription className="text-xs text-stone-500 dark:text-stone-400">
                        {selected
                            ? `${selected.room_name} · ${selected.destination}, Cambodia`
                            : `${bookings.length} reservation${bookings.length !== 1 ? 's' : ''}`}
                    </SheetDescription>
                </SheetHeader>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-4">
                    {loading && bookings.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-xs text-stone-500">
                            <Loader2 className="mb-2 h-6 w-6 animate-spin text-[#B5893D]" />
                            Loading your reservations...
                        </div>
                    ) : selected ? (
                        /* DETAIL VIEW */
                        <div className="space-y-3.5 text-xs">
                            {resolveImage(selected.image_path) && (
                                <div className="overflow-hidden rounded-xl border border-stone-200 dark:border-stone-800">
                                    <img
                                        src={resolveImage(selected.image_path)}
                                        alt={selected.room_name}
                                        className="h-40 w-full object-cover"
                                    />
                                </div>
                            )}

                            <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-[#181613]">
                                <div>
                                    <div className="font-semibold text-stone-900 dark:text-white">
                                        Room #{selected.room_number} —{' '}
                                        {selected.room_name}
                                    </div>
                                    <div className="mt-0.5 flex items-center gap-1 text-stone-500">
                                        <MapPin className="h-3 w-3 text-[#B5893D] dark:text-[#D4AD63]" />
                                        <span>
                                            GrandStay {selected.destination},
                                            Cambodia
                                            {selected.size_sqm
                                                ? ` · ${selected.size_sqm} m²`
                                                : ''}
                                        </span>
                                    </div>
                                </div>
                                <StatusBadge value={selected.booking_status} />
                            </div>

                            <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-[#181613]">
                                <div className="font-semibold text-stone-500">
                                    Stay Details
                                </div>
                                <div className="mt-1.5 flex items-center gap-1.5 font-mono text-stone-900 dark:text-white">
                                    <CalendarDays className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                                    {selected.check_in_date} →{' '}
                                    {selected.check_out_date} (
                                    {selected.total_nights}n)
                                </div>
                                <div className="mt-1 flex items-center gap-1.5 text-stone-500">
                                    <Users className="h-3.5 w-3.5" />
                                    <span>
                                        {selected.adults_count} Adult
                                        {selected.adults_count !== 1 ? 's' : ''}
                                        {selected.children_count > 0
                                            ? `, ${selected.children_count} Child`
                                            : ''}
                                    </span>
                                </div>
                            </div>

                            {/* Perks */}
                            <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-[#181613]">
                                <div className="flex items-center gap-1 font-semibold text-stone-500">
                                    <Sparkles className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <span>Included Perks</span>
                                </div>
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                    <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10.5px] font-medium text-emerald-700 dark:text-emerald-300">
                                        Pool, Gym &amp; Thermal
                                    </span>
                                    {(selected.amenities ?? [])
                                        .slice(0, 4)
                                        .map((a) => (
                                            <span
                                                key={a}
                                                className="rounded border border-stone-200 bg-stone-50 px-2 py-0.5 text-[10.5px] text-stone-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300"
                                            >
                                                {a}
                                            </span>
                                        ))}
                                </div>
                            </div>

                            {/* Payment */}
                            <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-[#181613]">
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-1 font-semibold text-stone-500">
                                        <CreditCard className="h-3.5 w-3.5" />
                                        Payment
                                    </span>
                                    <StatusBadge
                                        value={
                                            selected.payment?.payment_status ??
                                            'Pending'
                                        }
                                    />
                                </div>
                                <div className="mt-1.5 flex items-center justify-between">
                                    <span className="text-stone-600 dark:text-stone-400">
                                        {selected.payment?.payment_method ??
                                            'Pending'}
                                    </span>
                                    <span className="font-mono text-sm font-bold text-stone-900 dark:text-white">
                                        ${selected.total_amount.toFixed(2)}
                                    </span>
                                </div>
                                {selected.payment?.transaction_ref && (
                                    <div className="mt-1 font-mono text-[10.5px] text-stone-400">
                                        {selected.payment.transaction_ref}
                                    </div>
                                )}
                            </div>

                            {selected.special_requests && (
                                <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-[#181613]">
                                    <div className="font-semibold text-stone-500">
                                        Special Requests
                                    </div>
                                    <p className="mt-1 text-stone-700 dark:text-stone-300">
                                        {selected.special_requests}
                                    </p>
                                </div>
                            )}

                            {/* Actions */}
                            <div className="flex flex-col gap-2 pt-1">
                                <Link
                                    href={`/bookings/${selected.id}/receipt`}
                                    onClick={() => onOpenChange(false)}
                                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#B5893D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#916B29] dark:bg-[#D4AD63] dark:text-stone-950"
                                >
                                    <ReceiptText className="h-3.5 w-3.5" />
                                    View Official Receipt
                                </Link>
                                {(selected.booking_status === 'Pending' ||
                                    selected.booking_status ===
                                        'Confirmed') && (
                                    <button
                                        type="button"
                                        disabled={cancelling}
                                        onClick={() =>
                                            handleCancel(selected.id)
                                        }
                                        className="w-full rounded-full border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-300"
                                    >
                                        {cancelling
                                            ? 'Cancelling...'
                                            : 'Cancel Reservation'}
                                    </button>
                                )}
                            </div>
                        </div>
                    ) : bookings.length === 0 ? (
                        /* EMPTY STATE */
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white px-4 py-16 text-center dark:border-stone-700 dark:bg-[#181613]">
                            <CalendarCheck2 className="mb-3 h-9 w-9 text-stone-300 dark:text-stone-600" />
                            <p className="font-serif text-base font-medium text-stone-700 dark:text-stone-300">
                                No bookings yet
                            </p>
                            <p className="mt-1 text-xs text-stone-400">
                                Book a room or suite to see your reservations
                                here.
                            </p>
                            <Link
                                href="/suites"
                                onClick={() => onOpenChange(false)}
                                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white dark:bg-[#D4AD63] dark:text-stone-950"
                            >
                                Browse Suites
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    ) : (
                        /* LIST VIEW */
                        <div className="flex flex-col gap-3">
                            {bookings.map((b) => {
                                const imgSrc = resolveImage(b.image_path);
                                return (
                                    <button
                                        key={b.id}
                                        type="button"
                                        onClick={() => setSelected(b)}
                                        className="group flex w-full overflow-hidden rounded-xl border border-stone-200 bg-white text-left transition hover:border-[#B5893D]/60 hover:shadow-sm dark:border-stone-800 dark:bg-[#181613] dark:hover:border-[#D4AD63]/50"
                                    >
                                        {imgSrc && (
                                            <div className="w-24 shrink-0 bg-stone-200 dark:bg-stone-800">
                                                <img
                                                    src={imgSrc}
                                                    alt={b.room_name}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        )}
                                        <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-3">
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="min-w-0">
                                                    <div className="font-mono text-[10.5px] font-semibold text-[#916B29] dark:text-[#E6C580]">
                                                        {b.booking_ref}
                                                    </div>
                                                    <div className="truncate text-xs font-semibold text-stone-900 dark:text-white">
                                                        {b.room_name}
                                                    </div>
                                                </div>
                                                <StatusBadge
                                                    value={b.booking_status}
                                                />
                                            </div>

                                            <div className="flex items-center gap-1 text-[11px] text-stone-500">
                                                <MapPin className="h-3 w-3 shrink-0" />
                                                <span className="truncate">
                                                    {b.destination}
                                                </span>
                                            </div>

                                            <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-1.5 text-[11px] dark:border-stone-800">
                                                <span className="text-stone-500">
                                                    {b.check_in_date} (
                                                    {b.total_nights}n)
                                                </span>
                                                <span className="font-mono font-semibold text-stone-900 dark:text-white">
                                                    ${b.total_amount.toFixed(2)}
                                                </span>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <SheetFooter className="border-t border-stone-200/80 bg-white px-4 py-3 dark:border-stone-800 dark:bg-[#181613]">
                    <div className="flex items-center gap-2">
                        <Link
                            href="/my-bookings"
                            onClick={() => onOpenChange(false)}
                            className="flex-1 rounded-full border border-stone-300 px-3 py-2 text-center text-xs font-semibold text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                        >
                            Full Page
                        </Link>
                        <Link
                            href="/dashboard"
                            onClick={() => onOpenChange(false)}
                            className="flex-1 rounded-full bg-stone-900 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950"
                        >
                            Guest Dashboard
                        </Link>
                    </div>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
