import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ScrollRevealSectionProps = {
    id?: string;
    className?: string;
    children: ReactNode;
    skeleton: ReactNode;
    /** Brief shimmer duration (ms) when scrolling into view */
    loadDelayMs?: number;
    /** Minimum height to prevent layout shift when off-screen */
    minHeightClass?: string;
};

/**
 * Loads and animates a section's content only when it enters the viewport
 * (scrolling down or back up), showing its skeleton while off-screen or loading.
 */
export function ScrollRevealSection({
    id,
    className,
    children,
    skeleton,
    loadDelayMs = 220,
    minHeightClass = 'min-h-[200px]',
}: ScrollRevealSectionProps) {
    const ref = useRef<HTMLElement>(null);
    const [phase, setPhase] = useState<'idle' | 'loading' | 'loaded'>('idle');

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        let timer: ReturnType<typeof setTimeout> | null = null;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setPhase('loading');
                    if (timer) clearTimeout(timer);
                    timer = setTimeout(() => {
                        setPhase('loaded');
                    }, loadDelayMs);
                } else {
                    if (timer) {
                        clearTimeout(timer);
                        timer = null;
                    }
                    setPhase('idle');
                }
            },
            {
                rootMargin: '80px 0px 80px 0px',
                threshold: 0.04,
            },
        );

        observer.observe(el);

        return () => {
            if (timer) clearTimeout(timer);
            observer.disconnect();
        };
    }, [loadDelayMs]);

    return (
        <section ref={ref} id={id} className={cn(minHeightClass, className)}>
            {phase === 'loaded' ? (
                <div className="animate-fade-in-up">{children}</div>
            ) : (
                skeleton
            )}
        </section>
    );
}
