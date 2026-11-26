import { cn } from '@/lib/utils';

/* ─────────────────────────────────────────────────────────────
   Base shimmer block
───────────────────────────────────────────────────────────── */
function Shimmer({ className }: { className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={cn('animate-shimmer rounded-lg', className)}
        />
    );
}

/* ─────────────────────────────────────────────────────────────
   Room preview card skeleton
───────────────────────────────────────────────────────────── */
export function RoomCardSkeleton({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                'flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white dark:border-stone-800 dark:bg-[#181613]',
                className,
            )}
            aria-label="Loading room…"
        >
            {/* Fixed-height Image */}
            <Shimmer className="h-44 w-full shrink-0 rounded-none" />

            {/* Content with matching fixed-height sections */}
            <div className="flex flex-1 flex-col p-4">
                <div className="flex h-12 items-start justify-between gap-2">
                    <Shimmer className="h-5 w-3/5" />
                    <Shimmer className="h-5 w-11 rounded-full" />
                </div>
                <div className="mt-1.5 flex h-8 flex-col justify-between">
                    <Shimmer className="h-3 w-full" />
                    <Shimmer className="h-3 w-4/5" />
                </div>

                <div className="mt-3 flex h-12 flex-wrap content-start gap-1">
                    <Shimmer className="h-5 w-12 rounded-md" />
                    <Shimmer className="h-5 w-10 rounded-md" />
                    <Shimmer className="h-5 w-14 rounded-md" />
                </div>

                <div className="mt-auto flex h-14 items-end justify-between border-t border-stone-100 pt-3 dark:border-stone-800/80">
                    <div className="flex flex-col gap-1">
                        <Shimmer className="h-2.5 w-20" />
                        <Shimmer className="h-5 w-14" />
                    </div>
                    <Shimmer className="h-7 w-20 rounded-full" />
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   Full room grid skeleton (4 cards on desktop)
───────────────────────────────────────────────────────────── */
export function RoomGridSkeleton({ count = 8 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: count }).map((_, i) => (
                <RoomCardSkeleton
                    key={i}
                    className={`stagger-${Math.min(i + 1, 6) as 1}`}
                />
            ))}
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   Hero search bar skeleton
───────────────────────────────────────────────────────────── */
export function HeroSearchBarSkeleton() {
    return (
        <div className="mx-auto w-full max-w-5xl rounded-2xl border border-white/25 bg-white/95 p-3 shadow-2xl dark:border-stone-700/80 dark:bg-[#191714]/95">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col gap-2 px-3 py-2">
                        <Shimmer className="h-3 w-20 rounded-full" />
                        <Shimmer className="h-5 w-full" />
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   Stats strip skeleton
───────────────────────────────────────────────────────────── */
export function StatsStripSkeleton() {
    return (
        <div className="grid grid-cols-2 divide-x divide-stone-200/70 lg:grid-cols-4 dark:divide-stone-800/70">
            {[0, 1, 2, 3].map((i) => (
                <div
                    key={i}
                    className="flex flex-col items-center gap-2 px-4 py-6"
                >
                    <Shimmer className="h-9 w-16" />
                    <Shimmer className="h-3 w-28" />
                </div>
            ))}
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   Destination card skeleton
───────────────────────────────────────────────────────────── */
export function DestinationCardSkeleton({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                'flex h-64 w-full items-end overflow-hidden rounded-2xl bg-stone-200 p-6 dark:bg-stone-800',
                className,
            )}
            aria-label="Loading destination…"
        >
            <Shimmer className="absolute inset-0 h-full w-full rounded-none" />
            <div className="relative z-10 flex w-full items-end justify-between">
                <div className="flex flex-col gap-1.5">
                    <Shimmer className="h-3 w-16" />
                    <Shimmer className="h-7 w-32" />
                </div>
                <Shimmer className="h-8 w-16" />
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   Review card skeleton
───────────────────────────────────────────────────────────── */
export function ReviewCardSkeleton({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                'flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-stone-800 dark:bg-[#191714]',
                className,
            )}
        >
            <div className="flex flex-col gap-3">
                <Shimmer className="h-4 w-20 rounded-full" />
                <Shimmer className="h-3.5 w-full" />
                <Shimmer className="h-3.5 w-5/6" />
                <Shimmer className="h-3.5 w-4/6" />
            </div>
            <div className="mt-6 border-t border-stone-100 pt-4 dark:border-stone-800">
                <Shimmer className="h-4 w-28" />
                <Shimmer className="mt-1.5 h-3 w-40" />
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   Full home page skeleton (shown while Inertia loads)
───────────────────────────────────────────────────────────── */
export function HomePageSkeleton() {
    return (
        <div className="flex min-h-screen flex-col bg-[#FAF8F5] dark:bg-[#11100E]">
            {/* Hero placeholder */}
            <div className="relative flex min-h-[90vh] items-end justify-center bg-stone-800 pb-24">
                <Shimmer className="absolute inset-0 rounded-none opacity-60" />
                <div className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center">
                    <Shimmer className="mx-auto mb-6 h-5 w-64 rounded-full" />
                    <Shimmer className="mx-auto mb-4 h-16 w-3/4" />
                    <Shimmer className="mx-auto mb-10 h-5 w-1/2" />
                    <HeroSearchBarSkeleton />
                </div>
            </div>

            {/* Stats */}
            <div className="border-b border-stone-200/80 bg-white dark:border-stone-800/80 dark:bg-[#161411]">
                <div className="mx-auto max-w-7xl">
                    <StatsStripSkeleton />
                </div>
            </div>

            {/* Rooms grid */}
            <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="mb-12 flex flex-col gap-4">
                    <Shimmer className="h-4 w-24" />
                    <Shimmer className="h-10 w-72" />
                </div>
                <RoomGridSkeleton count={6} />
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   Navbar skeleton
───────────────────────────────────────────────────────────── */
export function NavbarSkeleton() {
    return (
        <div className="flex h-16 items-center justify-between border-b border-stone-200/80 bg-[#FAF8F5]/92 px-6 backdrop-blur-md dark:border-stone-800/80 dark:bg-[#12100E]/92">
            <Shimmer className="h-9 w-40" />
            <div className="hidden gap-8 lg:flex">
                {[0, 1, 2, 3].map((i) => (
                    <Shimmer key={i} className="h-4 w-20" />
                ))}
            </div>
            <div className="flex gap-3">
                <Shimmer className="h-8 w-24 rounded-full" />
                <Shimmer className="h-8 w-28 rounded-full" />
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   Calendar skeleton (panel placeholder while loading)
───────────────────────────────────────────────────────────── */
export function CalendarSkeleton() {
    return (
        <div className="w-72 rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xl dark:border-stone-800 dark:bg-[#1C1A17]">
            <div className="mb-4 flex items-center justify-between">
                <Shimmer className="h-8 w-8 rounded-full" />
                <Shimmer className="h-5 w-32" />
                <Shimmer className="h-8 w-8 rounded-full" />
            </div>
            <div className="grid grid-cols-7 gap-y-1">
                {Array.from({ length: 35 }).map((_, i) => (
                    <Shimmer key={i} className="mx-auto h-9 w-9 rounded-full" />
                ))}
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   Loading overlay (full-screen spinner during page navigation)
───────────────────────────────────────────────────────────── */
export function PageLoadingOverlay() {
    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#FAF8F5]/80 backdrop-blur-sm dark:bg-[#11100E]/80">
            <div className="flex flex-col items-center gap-4">
                {/* Animated Arch Logo */}
                <svg
                    viewBox="0 0 48 48"
                    className="h-12 w-12 animate-[spin_1.4s_linear_infinite]"
                    aria-label="Loading…"
                >
                    <circle
                        cx="24"
                        cy="24"
                        r="20"
                        stroke="#B5893D"
                        strokeOpacity="0.2"
                        strokeWidth="3"
                        fill="none"
                    />
                    <path
                        d="M24 4 a20 20 0 0 1 20 20"
                        stroke="#B5893D"
                        strokeWidth="3"
                        strokeLinecap="round"
                        fill="none"
                    />
                </svg>
                <span className="font-serif text-sm text-stone-500 dark:text-stone-400">
                    Loading…
                </span>
            </div>
        </div>
    );
}
