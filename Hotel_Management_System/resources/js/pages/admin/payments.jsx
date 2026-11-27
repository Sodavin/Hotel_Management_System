import { Head, router } from '@inertiajs/react';
import { CreditCard, Search } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { Dropdown } from '@/components/hotel/dropdown';

const PAYMENT_STATUSES = ['Paid', 'Pending', 'Refunded', 'Failed'];
const PAYMENT_FILTER_OPTIONS = [
    { value: 'all', label: 'All Statuses' },
    ...PAYMENT_STATUSES.map((s) => ({ value: s, label: s })),
];
const PAYMENT_ROW_OPTIONS = PAYMENT_STATUSES.map((s) => ({
    value: s,
    label: s,
}));

export default function AdminPayments({ payments = [], summary, filters }) {
    const [search, setSearch] = useState(filters.q || '');

    const applyFilters = (overrides) => {
        router.get(
            '/admin/payments',
            { ...filters, q: search, ...overrides },
            { preserveScroll: true, preserveState: true },
        );
    };

    const handleStatusChange = (paymentId, status) => {
        router.patch(
            `/admin/payments/${paymentId}`,
            { payment_status: status },
            { preserveScroll: true },
        );
    };

    const summaryCards = [
        { label: 'Collected (Paid)', value: summary.paid },
        { label: 'Pending', value: summary.pending },
        { label: 'Refunded', value: summary.refunded },
        { label: 'Failed', value: summary.failed },
    ];

    return (
        <>
            <Head title="Payments" />
            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                        Billing &amp; Ledger
                    </p>
                    <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                        Payments ({payments.length})
                    </h1>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {summaryCards.map((item) => (
                        <div
                            key={item.label}
                            className="rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-[#181613]"
                        >
                            <div className="text-xs text-stone-500 dark:text-stone-400">
                                {item.label}
                            </div>
                            <div className="mt-2 font-mono text-xl font-semibold text-stone-900 dark:text-white">
                                ${item.value.toFixed(2)}
                            </div>
                        </div>
                    ))}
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
                            placeholder="Search transaction ref, booking ref, guest, method..."
                            className="h-9 w-full rounded-lg border border-stone-200 bg-white pr-3 pl-9 text-xs text-stone-900 outline-none focus:border-[#B5893D] dark:border-stone-700 dark:bg-[#141210] dark:text-stone-100"
                        />
                    </form>

                    <div className="w-40">
                        <Dropdown
                            value={filters.status}
                            onChange={(val) => applyFilters({ status: val })}
                            options={PAYMENT_FILTER_OPTIONS}
                            className="h-9"
                        />
                    </div>
                </div>

                {/* Payments Table */}
                <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-[#181613]">
                    <table className="w-full text-left text-xs">
                        <thead>
                            <tr className="border-b border-stone-200 bg-stone-50/70 text-stone-500 dark:border-stone-800 dark:bg-[#141210] dark:text-stone-400">
                                <th className="px-4 py-3 font-medium">
                                    Transaction Ref
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Booking / Guest
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Method
                                </th>
                                <th className="px-4 py-3 font-medium">Date</th>
                                <th className="px-4 py-3 font-medium">
                                    Amount
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Status
                                </th>
                                <th className="px-4 py-3 text-right font-medium">
                                    Update
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                            {payments.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="py-12 text-center text-stone-400"
                                    >
                                        <CreditCard className="mx-auto mb-2 h-6 w-6 opacity-50" />
                                        No payment records found.
                                    </td>
                                </tr>
                            ) : (
                                payments.map((p) => (
                                    <tr
                                        key={p.id}
                                        className="hover:bg-stone-50/60 dark:hover:bg-stone-900/30"
                                    >
                                        <td className="px-4 py-3 font-mono font-semibold text-stone-900 dark:text-stone-100">
                                            {p.transaction_ref || '—'}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="font-mono text-[11px] font-semibold text-[#916B29] dark:text-[#E6C580]">
                                                {p.booking_ref}
                                            </div>
                                            <div className="text-stone-700 dark:text-stone-300">
                                                {p.guest_name} · {p.room_number}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-stone-700 dark:text-stone-300">
                                            {p.payment_method}
                                        </td>
                                        <td className="px-4 py-3 text-stone-500">
                                            {p.payment_date || '—'}
                                        </td>
                                        <td className="px-4 py-3 font-mono font-semibold text-stone-900 dark:text-white">
                                            ${p.amount_paid.toFixed(2)}
                                        </td>
                                        <td className="px-4 py-3">
                                            <StatusBadge
                                                value={p.payment_status}
                                            />
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="ml-auto w-28">
                                                <Dropdown
                                                    value={p.payment_status}
                                                    onChange={(val) =>
                                                        handleStatusChange(
                                                            p.id,
                                                            val,
                                                        )
                                                    }
                                                    options={
                                                        PAYMENT_ROW_OPTIONS
                                                    }
                                                    className="h-8"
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
        </>
    );
}

AdminPayments.layout = {
    breadcrumbs: [
        { title: 'Admin Overview', href: '/admin' },
        { title: 'Payments', href: '/admin/payments' },
    ],
};
