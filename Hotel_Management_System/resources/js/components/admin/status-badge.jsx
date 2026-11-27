const STATUS_STYLES = {
    Available:
        'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    Booked: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    Maintenance:
        'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',

    Confirmed: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
    Pending:
        'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    'Checked-In':
        'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    'Checked-Out':
        'border-stone-400/30 bg-stone-500/10 text-stone-700 dark:text-stone-300',
    Cancelled:
        'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',

    Paid: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    Refunded:
        'border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300',
    Failed: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',

    Approved:
        'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    Hidden: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',

    Admin: 'border-[#B5893D]/40 bg-[#B5893D]/15 text-[#916B29] dark:text-[#E6C580]',
    Customer:
        'border-stone-300 bg-stone-100 text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300',
};

export function StatusBadge({ value, className = '' }) {
    const style =
        STATUS_STYLES[value] ??
        'border-stone-300 bg-stone-100 text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300';

    return (
        <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${style} ${className}`}
        >
            {value}
        </span>
    );
}
