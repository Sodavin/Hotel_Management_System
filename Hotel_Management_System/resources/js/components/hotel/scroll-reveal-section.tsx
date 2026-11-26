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
    loadDelayMs = 210,
    minHeightClass = 'min-h-[200px]',
}: ScrollRevealSectionProps) {
    const ref = useRef<HTMLElement>(null);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        if (loaded) return;

        const el = ref.current;
        if (!el) return;

        let timer: ReturnType<typeof setTimeout> | null = null;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    observer.disconnect();
                    if (loadDelayMs <= 0) {
                        setLoaded(true);
                    } else {
                        timer = setTimeout(() => {
                            setLoaded(true);
                        }, loadDelayMs);
                    }
                }
            },
            {
                rootMargin: '130px 0px 130px 0px',
                threshold: 0.02,
            },
        );

        observer.observe(el);

        return () => {
            if (timer) clearTimeout(timer);
            observer.disconnect();
        };
    }, [loaded, loadDelayMs]);

    return (
        <section
            ref={ref}
            id={id}
            style={{ overflowAnchor: 'none' }}
            className={cn(minHeightClass, className)}
        >
            {loaded ? (
                <div className="animate-fade-in-up">{children}</div>
            ) : (
                skeleton
            )}
        </section>
    );
}
