import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    BedDouble,
    CalendarDays,
    CheckCircle2,
    Clock,
    CreditCard,
    MapPin,
    Printer,
    ReceiptText,
    Sparkles,
    Users,
} from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';

export default function BookingReceipt({ booking }) {
    const { auth } = usePage().props;
    const isPaid = booking.payment?.payment_status === 'Paid';

    return (
        <HotelLayout>
            <Head title={`Receipt — ${booking.booking_ref}`} />

            <section className="min-h-screen bg-[#FAF8F5] pt-24 pb-16 dark:bg-[#0E0C0A] print:bg-white print:pt-4 print:pb-4">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    {/* Top Actions (hidden on print) */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
                        <Link
                            href={auth?.user ? '/my-bookings' : '/suites'}
                            className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 transition-colors hover:text-[#916B29] dark:text-stone-400 dark:hover:text-[#E6C580]"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            {auth?.user
                                ? 'Back to My Bookings'
                                : 'Back to Suites'}
                        </Link>

                        <div className="flex items-center gap-2.5">
                            <button
                                type="button"
                                onClick={() => window.print()}
                                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 transition-colors hover:border-[#B5893D] hover:text-[#916B29] dark:border-stone-700 dark:bg-[#181613] dark:text-stone-200 dark:hover:border-[#D4AD63] dark:hover:text-[#E6C580]"
                            >
                                <Printer className="h-3.5 w-3.5" />
                                Print / Save PDF
                            </button>
                            {auth?.user && (
                                <Link
                                    href="/dashboard"
                                    className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                                >
                                    Go to Dashboard
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Receipt Card */}
                    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-[#181613] print:border-stone-300 print:shadow-none">
                        {/* Receipt Banner */}
                        <div className="border-b border-stone-200 bg-gradient-to-r from-[#B5893D]/12 via-[#FAF8F5] to-white p-6 sm:p-8 dark:border-stone-800 dark:from-[#D4AD63]/12 dark:via-[#181613] dark:to-[#181613]">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2">
                                        {isPaid ? (
                                            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                                        ) : (
                                            <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                                        )}
                                        <span className="text-[11px] font-semibold tracking-[0.2em] text-[#916B29] uppercase dark:text-[#E6C580]">
                                            {isPaid
                                                ? 'Official Payment Receipt'
                                                : 'Reservation Confirmation'}
                                        </span>
                                    </div>
                                    <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                                        GrandStay Hotels &amp; Resorts
                                    </h1>
                                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                        {booking.room?.destination
                                            ? `GrandStay ${booking.room.destination}, Cambodia`
                                            : 'Cambodia'}
                                        {' · '}Issued {booking.booking_date}
                                    </p>
                                </div>

                                <div className="text-left sm:text-right">
                                    <div className="text-[10px] font-medium tracking-wider text-stone-400 uppercase">
                                        Booking Reference
                                    </div>
                                    <div className="mt-0.5 font-mono text-lg font-bold text-[#916B29] dark:text-[#E6C580]">
                                        {booking.booking_ref}
                                    </div>
                                    <div className="mt-2 flex flex-wrap gap-1.5 sm:justify-end">
                                        <StatusBadge
                                            value={booking.booking_status}
                                        />
                                        {booking.payment && (
                                            <StatusBadge
                                                value={
                                                    booking.payment
                                                        .payment_status
                                                }
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Receipt Body */}
                        <div className="space-y-6 p-6 sm:p-8">
                            {/* Destination & Suite */}
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-xl border border-stone-200/80 bg-[#FAF8F5]/60 p-4 dark:border-stone-800 dark:bg-[#12100E]">
                                    <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                        <MapPin className="h-3.5 w-3.5" />
                                        Destination &amp; Accommodation
                                    </div>
                                    <div className="mt-2 font-serif text-lg font-semibold text-stone-900 dark:text-white">
                                        {booking.room?.room_name}
                                    </div>
                                    <div className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                                        {booking.room?.destination}, Cambodia ·
                                        Room{' '}
                                        <span className="font-mono font-semibold">
                                            {booking.room?.room_number}
                                        </span>
                                    </div>
                                    <div className="mt-1 text-xs text-stone-500">
                                        {booking.room?.room_type}
                                        {booking.room?.size_sqm
                                            ? ` · ${booking.room.size_sqm} m²`
                                            : ''}
                                    </div>
                                </div>

                                <div className="rounded-xl border border-stone-200/80 bg-[#FAF8F5]/60 p-4 dark:border-stone-800 dark:bg-[#12100E]">
                                    <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                        <Users className="h-3.5 w-3.5" />
                                        Guest Information
                                    </div>
                                    <div className="mt-2 text-sm font-semibold text-stone-900 dark:text-white">
                                        {booking.guest_name}
                                    </div>
                                    <div className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                                        {booking.guest_email}
                                    </div>
                                    {booking.guest_phone && (
                                        <div className="mt-0.5 text-xs text-stone-500">
                                            {booking.guest_phone}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Stay Dates */}
                            <div className="grid grid-cols-3 gap-3 rounded-xl border border-stone-200 p-4 text-xs dark:border-stone-800">
                                <div>
                                    <div className="flex items-center gap-1 text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                                        <CalendarDays className="h-3 w-3" />
                                        Check-in
                                    </div>
                                    <div className="mt-1 font-mono font-semibold text-stone-900 dark:text-white">
                                        {booking.check_in_date}
                                    </div>
                                    <div className="text-[11px] text-stone-400">
                                        From 2:00 PM
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center gap-1 text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                                        <CalendarDays className="h-3 w-3" />
                                        Check-out
                                    </div>
                                    <div className="mt-1 font-mono font-semibold text-stone-900 dark:text-white">
                                        {booking.check_out_date}
                                    </div>
                                    <div className="text-[11px] text-stone-400">
                                        Until 12:00 PM
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center gap-1 text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                                        <BedDouble className="h-3 w-3" />
                                        Duration &amp; Guests
                                    </div>
                                    <div className="mt-1 font-semibold text-stone-900 dark:text-white">
                                        {booking.total_nights} night
                                        {booking.total_nights !== 1 ? 's' : ''}
                                    </div>
                                    <div className="text-[11px] text-stone-500">
                                        {booking.adults_count} Adult
                                        {booking.adults_count !== 1 ? 's' : ''}
                                        {booking.children_count > 0
                                            ? `, ${booking.children_count} Child`
                                            : ''}
                                    </div>
                                </div>
                            </div>

                            {/* Included Perks */}
                            <div>
                                <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                                    <Sparkles className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                                    Included Perks &amp; Amenities
                                </div>
                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                                        Mekong View Pool, Gym &amp; Thermal
                                        Access
                                    </span>
                                    {(booking.room?.amenities ?? []).map(
                                        (perk) => (
                                            <span
                                                key={perk}
                                                className="rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] text-stone-700 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-300"
                                            >
                                                {perk}
                                            </span>
                                        ),
                                    )}
                                </div>
                            </div>

                            {/* Special Requests */}
                            {booking.special_requests && (
                                <div className="rounded-xl border border-stone-200 p-3.5 text-xs dark:border-stone-800">
                                    <div className="font-semibold text-stone-500">
                                        Special Requests
                                    </div>
                                    <p className="mt-1 text-stone-700 dark:text-stone-300">
                                        {booking.special_requests}
                                    </p>
                                </div>
                            )}

                            {/* Payment Breakdown */}
                            <div className="rounded-xl border border-stone-200 p-4 dark:border-stone-800">
                                <div className="mb-3 flex items-center justify-between border-b border-stone-100 pb-2.5 dark:border-stone-800">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900 dark:text-white">
                                        <ReceiptText className="h-4 w-4 text-[#B5893D] dark:text-[#D4AD63]" />
                                        Payment Summary
                                    </span>
                                    {booking.payment?.transaction_ref && (
                                        <span className="font-mono text-[11px] text-stone-500">
                                            {booking.payment.transaction_ref}
                                        </span>
                                    )}
                                </div>

                                <div className="space-y-2 text-xs">
                                    <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                        <span>
                                            $
                                            {Number(
                                                booking.room?.price_per_night ??
                                                    0,
                                            ).toFixed(2)}{' '}
                                            &times; {booking.total_nights} night
                                            {booking.total_nights !== 1
                                                ? 's'
                                                : ''}
                                        </span>
                                        <span className="font-mono">
                                            ${booking.total_amount.toFixed(2)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                        <span>
                                            Resort Facilities &amp; Taxes
                                        </span>
                                        <span className="text-emerald-600 dark:text-emerald-400">
                                            Included
                                        </span>
                                    </div>
                                    {booking.payment && (
                                        <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                            <span className="inline-flex items-center gap-1">
                                                <CreditCard className="h-3.5 w-3.5" />
                                                Payment Method
                                            </span>
                                            <span className="font-medium text-stone-900 dark:text-white">
                                                {booking.payment.payment_method}
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex justify-between border-t border-stone-200 pt-2.5 text-sm font-semibold text-stone-900 dark:border-stone-800 dark:text-white">
                                        <span>
                                            {isPaid
                                                ? 'Total Paid'
                                                : 'Total Due at Check-in'}
                                        </span>
                                        <span className="font-mono text-base text-[#916B29] dark:text-[#E6C580]">
                                            ${booking.total_amount.toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </HotelLayout>
    );
}
