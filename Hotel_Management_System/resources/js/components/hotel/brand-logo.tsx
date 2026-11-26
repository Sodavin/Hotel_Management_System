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
                    role="img"
                    aria-label="GrandStay Hotels & Resorts logo"
                >
                    <path
                        d="M7.5 25V14.5C7.5 9.80558 11.3056 6 16 6C20.6944 6 24.5 9.80558 24.5 14.5V25"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                    />
                    <path
                        d="M11.5 25V15.25C11.5 12.7647 13.5147 10.75 16 10.75C18.4853 10.75 20.5 12.7647 20.5 15.25V25"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeOpacity="0.72"
                        strokeLinecap="round"
                    />
                    <circle cx="16" cy="15.75" r="1.85" fill="currentColor" />
                    <path
                        d="M5.5 25H26.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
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
