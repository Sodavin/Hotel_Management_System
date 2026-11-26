import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import { cn } from '@/lib/utils';

type BrandLogoProps = {
    variant?: 'auto' | 'light';
    className?: string;
};

export function BrandLogo({ variant = 'auto', className }: BrandLogoProps) {
    const isLight = variant === 'light';

    return (
        <Link
            href={home()}
            className={cn(
                'group inline-flex items-center gap-3 focus:outline-none',
                className,
            )}
        >
            {/* Architectural Khmer Arch & Keyhole Monogram */}
            <div
                className={cn(
                    'relative flex h-10 w-10 items-center justify-center rounded-sm border transition-colors duration-300',
                    isLight
                        ? 'border-white/30 bg-white/10 text-[#E6C580] backdrop-blur-sm group-hover:border-[#E6C580]'
                        : 'border-[#B5893D]/40 bg-[#B5893D]/10 text-[#B5893D] group-hover:border-[#B5893D] dark:border-[#D4AD63]/40 dark:text-[#D4AD63]',
                )}
            >
                <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    aria-hidden="true"
                >
                    <path
                        d="M7 26V14C7 9.02944 11.0294 5 16 5C20.9706 5 25 9.02944 25 14V26"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                    />
                    <path
                        d="M11.5 26V15C11.5 12.5147 13.5147 10.5 16 10.5C18.4853 10.5 20.5 12.5147 20.5 15V26"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeOpacity="0.7"
                    />
                    <circle cx="16" cy="15.5" r="1.75" fill="currentColor" />
                    <path
                        d="M5 26H27"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                    />
                </svg>
            </div>

            <div className="flex flex-col leading-none">
                <span
                    className={cn(
                        'font-serif text-2xl font-semibold tracking-tight transition-colors',
                        isLight
                            ? 'text-white'
                            : 'text-stone-900 dark:text-stone-100',
                    )}
                >
                    GrandStay
                </span>
                <span
                    className={cn(
                        'mt-0.5 text-[9px] font-medium tracking-[0.26em] uppercase',
                        isLight
                            ? 'text-[#E6C580]'
                            : 'text-[#B5893D] dark:text-[#D4AD63]',
                    )}
                >
                    Hotels &amp; Resorts
                </span>
            </div>
        </Link>
    );
}
