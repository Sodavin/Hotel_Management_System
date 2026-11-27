import { router } from '@inertiajs/react';

const STORAGE_KEY = 'grandstay_scroll_positions';
const LAST_SUITES_KEY = 'grandstay_last_suites_url';

let initialized = false;
let activeUrl = null;
let pendingRestore = false;
let pendingRestoreUrl = null;
let isRestoring = false;
let scrollRaf = null;

function getCurrentKey() {
    return `${window.location.pathname}${window.location.search}`;
}

function readPositions() {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function writePosition(key, y) {
    if (!key) return;
    try {
        const positions = readPositions();
        positions[key] = Math.max(0, Math.round(y));
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
    } catch {
        // Ignore storage quota / private mode errors
    }
}

function getLastSuitesUrl() {
    try {
        return sessionStorage.getItem(LAST_SUITES_KEY);
    } catch {
        return null;
    }
}

function setLastSuitesUrl(url) {
    try {
        sessionStorage.setItem(LAST_SUITES_KEY, url);
    } catch {
        // Ignore storage errors
    }
}

function restoreScrollPosition(targetY) {
    if (typeof targetY !== 'number' || targetY <= 0) {
        isRestoring = false;
        return;
    }

    isRestoring = true;
    let attempts = 0;

    const applyScroll = () => {
        window.scrollTo({ top: targetY, behavior: 'instant' });
        attempts += 1;

        const maxScrollable =
            document.documentElement.scrollHeight - window.innerHeight;

        if (
            attempts < 8 &&
            (Math.abs(window.scrollY - targetY) > 2 || maxScrollable < targetY)
        ) {
            requestAnimationFrame(applyScroll);
            return;
        }

        requestAnimationFrame(() => {
            isRestoring = false;
        });
    };

    requestAnimationFrame(() => {
        requestAnimationFrame(applyScroll);
    });
}

export function initializeScrollRestoration() {
    if (initialized || typeof window === 'undefined') return;
    initialized = true;
    activeUrl = getCurrentKey();

    window.addEventListener(
        'scroll',
        () => {
            if (isRestoring || pendingRestore) return;
            if (scrollRaf) cancelAnimationFrame(scrollRaf);

            scrollRaf = requestAnimationFrame(() => {
                if (isRestoring || pendingRestore) return;
                const currentKey = getCurrentKey();
                activeUrl = currentKey;
                writePosition(currentKey, window.scrollY);
                if (window.location.pathname === '/suites') {
                    setLastSuitesUrl(currentKey);
                }
            });
        },
        { passive: true },
    );

    window.addEventListener('popstate', () => {
        pendingRestore = true;
        isRestoring = true;
    });

    router.on('before', () => {
        if (pendingRestore || isRestoring) return;
        const keyToSave = activeUrl || getCurrentKey();
        writePosition(keyToSave, window.scrollY);

        if (window.location.pathname === '/suites') {
            setLastSuitesUrl(keyToSave);
        }
    });

    router.on('navigate', () => {
        const currentKey = getCurrentKey();
        const shouldRestore =
            pendingRestore || pendingRestoreUrl === currentKey;

        pendingRestore = false;
        pendingRestoreUrl = null;
        activeUrl = currentKey;

        if (!shouldRestore) {
            isRestoring = false;
            return;
        }

        const positions = readPositions();
        const savedY = positions[currentKey];
        restoreScrollPosition(savedY);
    });
}

export function handleBackToSuites(event) {
    event.preventDefault();
    const targetUrl = getLastSuitesUrl() || '/suites';
    pendingRestoreUrl = targetUrl;
    isRestoring = true;
    router.visit(targetUrl, { preserveScroll: true });
}
