import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

const SCROLL_THRESHOLD = 280;
const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function BackToTop() {
    const [visible, setVisible] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const updateScroll = () => {
            const scrollTop =
                window.scrollY || document.documentElement.scrollTop;
            const docHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;

            setVisible(scrollTop > SCROLL_THRESHOLD);
            setProgress(
                docHeight > 0
                    ? Math.min(1, Math.max(0, scrollTop / docHeight))
                    : 0,
            );
        };

        updateScroll();
        window.addEventListener('scroll', updateScroll, { passive: true });
        window.addEventListener('resize', updateScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', updateScroll);
            window.removeEventListener('resize', updateScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            tabIndex={visible ? 0 : -1}
            className={`group fixed right-6 bottom-22 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-stone-200/90 bg-white/90 text-stone-800 shadow-[0_8px_24px_rgba(17,16,14,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B5893D]/60 hover:text-[#916B29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5893D] dark:border-stone-800 dark:bg-[#191714]/90 dark:text-stone-100 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)] dark:hover:border-[#D4AD63]/60 dark:hover:text-[#E6C580] ${
                visible
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
            }`}
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            >
                <circle
                    cx="24"
                    cy="24"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className="text-stone-200/70 dark:text-stone-700/60"
                />
                <circle
                    cx="24"
                    cy="24"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={strokeDashoffset}
                    className="text-[#B5893D] transition-[stroke-dashoffset] duration-150 dark:text-[#D4AD63]"
                />
            </svg>
            <ArrowUp
                size={17}
                className="relative transition-transform duration-300 group-hover:-translate-y-0.5"
            />
        </button>
    );
}
