import { router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

export function TopProgressBar() {
    const [visible, setVisible] = useState(true);
    const [progress, setProgress] = useState(14);
    const trickleRef = useRef(null);
    const hideTimerRef = useRef(null);

    useEffect(() => {
        const clearTimers = () => {
            if (trickleRef.current) {
                clearInterval(trickleRef.current);
                trickleRef.current = null;
            }
            if (hideTimerRef.current) {
                clearTimeout(hideTimerRef.current);
                hideTimerRef.current = null;
            }
        };

        const startBar = (initial = 14) => {
            clearTimers();
            setVisible(true);
            setProgress(initial);

            trickleRef.current = setInterval(() => {
                setProgress((prev) => {
                    if (prev >= 90) return prev;
                    const step = prev < 50 ? 12 : prev < 75 ? 6 : 2;
                    return Math.min(90, prev + step);
                });
            }, 140);
        };

        const finishBar = () => {
            clearTimers();
            setProgress(100);
            hideTimerRef.current = setTimeout(() => {
                setVisible(false);
                setProgress(0);
            }, 260);
        };

        // Initial page load-in progress sweep
        startBar(18);
        let initialDoneTimer = null;
        let fallbackTimer = null;
        let onLoad = null;

        if (document.readyState === 'complete') {
            initialDoneTimer = setTimeout(finishBar, 240);
        } else {
            onLoad = () => {
                if (fallbackTimer) clearTimeout(fallbackTimer);
                initialDoneTimer = setTimeout(finishBar, 140);
            };
            window.addEventListener('load', onLoad, { once: true });
            fallbackTimer = setTimeout(finishBar, 900);
        }

        // Inertia navigation progress
        const removeStart = router.on('start', () => {
            startBar(12);
        });

        const removeProgress = router.on('progress', (event) => {
            const pct = event?.detail?.progress?.percentage;
            if (typeof pct === 'number') {
                setProgress((prev) => Math.max(prev, Math.min(95, pct)));
            }
        });

        const removeFinish = router.on('finish', () => {
            finishBar();
        });

        return () => {
            clearTimers();
            if (initialDoneTimer) clearTimeout(initialDoneTimer);
            if (fallbackTimer) clearTimeout(fallbackTimer);
            if (onLoad) window.removeEventListener('load', onLoad);
            removeStart();
            removeProgress();
            removeFinish();
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none fixed top-0 right-0 left-0 z-[300] h-[3px] transition-opacity duration-200 ${
                visible ? 'opacity-100' : 'opacity-0'
            }`}
        >
            <div
                className="h-full bg-gradient-to-r from-[#B5893D] via-[#E6C580] to-[#D4AD63] shadow-[0_0_10px_rgba(212,173,99,0.75)] transition-[width] duration-200 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}
