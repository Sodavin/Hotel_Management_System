import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
/**
 * Loads and animates a section's content only when it enters the viewport
 * (scrolling down or back up), showing its skeleton while off-screen or loading.
 */
export function ScrollRevealSection({
    id = undefined,
    className = undefined,
    children,
    skeleton = null,
    loadDelayMs = 210,
    minHeightClass = 'min-h-[200px]',
}) {
    const ref = useRef(null);
    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
        if (loaded) return;
        const el = ref.current;
        if (!el) return;
        let timer = null;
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
