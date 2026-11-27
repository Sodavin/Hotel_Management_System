import { Head, router } from '@inertiajs/react';
import { Check, EyeOff, MessageSquareQuote, Star, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';

const TABS = [
    { value: 'all', label: 'All Reviews' },
    { value: 'pending', label: 'Pending Approval' },
    { value: 'approved', label: 'Approved' },
];

export default function AdminReviews({ reviews = [], filters }) {
    const applyFilter = (status) => {
        router.get(
            '/admin/reviews',
            { status },
            { preserveScroll: true, preserveState: true },
        );
    };

    const toggleApproval = (id) => {
        router.patch(
            `/admin/reviews/${id}/approve`,
            {},
            { preserveScroll: true },
        );
    };

    const handleDelete = (review) => {
        if (!window.confirm(`Delete review by ${review.guest_name}?`)) return;
        router.delete(`/admin/reviews/${review.id}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Guest Reviews" />
            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            Moderation
                        </p>
                        <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                            Guest Reviews ({reviews.length})
                        </h1>
                    </div>

                    <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 dark:border-stone-800 dark:bg-[#181613]">
                        {TABS.map((tab) => (
                            <button
                                key={tab.value}
                                type="button"
                                onClick={() => applyFilter(tab.value)}
                                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                                    filters.status === tab.value
                                        ? 'bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {reviews.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-stone-300 py-16 text-center text-sm text-stone-400 dark:border-stone-800">
                        <MessageSquareQuote className="mx-auto mb-2 h-7 w-7 opacity-50" />
                        No reviews in this queue.
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {reviews.map((rev) => (
                            <div
                                key={rev.id}
                                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#181613]"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <div className="font-semibold text-stone-900 dark:text-white">
                                                {rev.guest_name}
                                            </div>
                                            <div className="mt-0.5 text-[11px] text-stone-500">
                                                {rev.room_number} ·{' '}
                                                {rev.room_name} (
                                                {rev.destination})
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="inline-flex items-center gap-1 rounded-full bg-[#B5893D]/10 px-2 py-0.5 text-xs font-semibold text-[#B5893D]">
                                                <Star className="h-3 w-3 fill-current" />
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
                                    <p className="mt-3 text-xs leading-5 text-stone-600 dark:text-stone-300">
                                        &ldquo;{rev.comment}&rdquo;
                                    </p>
                                </div>

                                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 dark:border-stone-800">
                                    <span className="text-[11px] text-stone-400">
                                        {rev.created_at}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                toggleApproval(rev.id)
                                            }
                                            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                                        >
                                            {rev.is_approved ? (
                                                <>
                                                    <EyeOff className="h-3.5 w-3.5" />
                                                    Hide
                                                </>
                                            ) : (
                                                <>
                                                    <Check className="h-3.5 w-3.5" />
                                                    Approve
                                                </>
                                            )}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(rev)}
                                            className="rounded-lg p-1.5 text-stone-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                                            aria-label="Delete review"
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

AdminReviews.layout = {
    breadcrumbs: [
        { title: 'Admin Overview', href: '/admin' },
        { title: 'Reviews', href: '/admin/reviews' },
    ],
};
