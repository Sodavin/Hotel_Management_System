import { Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    Bot,
    Loader2,
    MapPin,
    Maximize2,
    Minimize2,
    RotateCcw,
    Send,
    Sparkles,
    User as UserIcon,
    X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

function getXsrfToken() {
    if (typeof document === 'undefined') return '';
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : '';
}

function resolveImage(path) {
    if (!path) return null;
    return path.startsWith('http') || path.startsWith('/')
        ? path
        : `/storage/${path}`;
}

function FormattedMessage({ text }) {
    const lines = String(text ?? '').split('\n');

    const renderInline = (line) => {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return parts.map((part, idx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return (
                    <strong key={idx} className="font-semibold">
                        {part.slice(2, -2)}
                    </strong>
                );
            }
            return part;
        });
    };

    return (
        <div className="space-y-1">
            {lines.map((line, i) => {
                const trimmed = line.trim();
                if (!trimmed) {
                    return <div key={i} className="h-1" />;
                }
                if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                    return (
                        <div key={i} className="flex items-start gap-1.5 pl-1">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#B5893D] dark:bg-[#D4AD63]" />
                            <span>{renderInline(trimmed.slice(2))}</span>
                        </div>
                    );
                }
                return <p key={i}>{renderInline(line)}</p>;
            })}
        </div>
    );
}

export function AiConciergeWidget() {
    const [open, setOpen] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const [loadingHistory, setLoadingHistory] = useState(false);
    const [conversationId, setConversationId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [quickPrompts, setQuickPrompts] = useState([]);
    const [input, setInput] = useState('');
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');
    const scrollRef = useRef(null);
    const inputRef = useRef(null);

    const loadHistory = useCallback(async () => {
        if (loaded || loadingHistory) return;
        setLoadingHistory(true);
        try {
            const res = await fetch('/concierge/history', {
                headers: { Accept: 'application/json' },
            });
            if (res.ok) {
                const data = await res.json();
                setConversationId(data.conversationId ?? null);
                setMessages(Array.isArray(data.messages) ? data.messages : []);
                setQuickPrompts(
                    Array.isArray(data.quickPrompts) ? data.quickPrompts : [],
                );
                setLoaded(true);
            }
        } catch {
            // Keep default state on network error
        } finally {
            setLoadingHistory(false);
        }
    }, [loaded, loadingHistory]);

    useEffect(() => {
        if (!open) return;
        const loadTimer = setTimeout(() => loadHistory(), 0);
        const focusTimer = setTimeout(() => inputRef.current?.focus(), 120);
        return () => {
            clearTimeout(loadTimer);
            clearTimeout(focusTimer);
        };
    }, [open, loadHistory]);

    useEffect(() => {
        const openHandler = () => setOpen(true);
        const keyHandler = (e) => {
            if (e.key === 'Escape' && open) {
                setOpen(false);
            }
        };
        window.addEventListener('open-ai-concierge', openHandler);
        window.addEventListener('keydown', keyHandler);
        return () => {
            window.removeEventListener('open-ai-concierge', openHandler);
            window.removeEventListener('keydown', keyHandler);
        };
    }, [open]);

    useEffect(() => {
        if (open && scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [open, messages, sending]);

    const sendMessage = async (text) => {
        const trimmed = (text ?? input).trim();
        if (!trimmed || sending) return;

        setError('');
        setInput('');
        setSending(true);

        const optimisticId = `temp-${Date.now()}`;
        setMessages((prev) => [
            ...prev,
            {
                id: optimisticId,
                sender: 'user',
                message: trimmed,
                metadata: {},
                created_at: '',
            },
        ]);

        try {
            const res = await fetch('/concierge/message', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-XSRF-TOKEN': getXsrfToken(),
                },
                body: JSON.stringify({
                    message: trimmed,
                    conversation_id: conversationId,
                }),
            });

            if (!res.ok) {
                throw new Error(
                    res.status === 429
                        ? 'Too many messages sent. Please wait a moment.'
                        : 'Could not reach the AI Concierge.',
                );
            }

            const data = await res.json();
            if (data.conversationId) {
                setConversationId(data.conversationId);
            }

            setMessages((prev) => [
                ...prev.filter((m) => m.id !== optimisticId),
                data.userMessage,
                data.assistantMessage,
            ]);
        } catch (err) {
            setMessages((prev) => prev.filter((m) => m.id !== optimisticId));
            setError(err.message || 'Something went wrong. Please try again.');
        } finally {
            setSending(false);
            setTimeout(() => inputRef.current?.focus(), 60);
        }
    };

    const handleReset = async () => {
        if (sending) return;
        setError('');
        try {
            const res = await fetch('/concierge/reset', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'X-XSRF-TOKEN': getXsrfToken(),
                },
            });
            if (res.ok) {
                const data = await res.json();
                setConversationId(data.conversationId);
                setMessages([]);
                inputRef.current?.focus();
            }
        } catch {
            // Ignore reset errors
        }
    };

    return (
        <>
            {/* Floating Chat Panel */}
            {open && (
                <div
                    role="dialog"
                    aria-label="GrandStay AI Concierge"
                    className={`fixed right-4 bottom-20 z-50 flex max-h-[calc(100vh-7.5rem)] w-[calc(100vw-2rem)] animate-in flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(17,16,14,0.32)] duration-200 fade-in-0 zoom-in-95 slide-in-from-bottom-4 sm:right-6 dark:border-stone-800 dark:bg-[#181613] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)] ${
                        expanded
                            ? 'h-[520px] sm:w-[440px]'
                            : 'h-[430px] sm:w-[340px]'
                    }`}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-stone-200/80 bg-gradient-to-r from-[#B5893D]/12 via-[#FAF8F5] to-white px-3.5 py-2.5 dark:border-stone-800 dark:from-[#D4AD63]/14 dark:via-[#141210] dark:to-[#181613]">
                        <div className="flex items-center gap-2.5">
                            <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#B5893D]/40 bg-[#B5893D]/15 text-[#916B29] dark:border-[#D4AD63]/40 dark:text-[#E6C580]">
                                <Sparkles className="h-3.5 w-3.5" />
                                <span className="absolute right-0 bottom-0 h-2 w-2 rounded-full border-2 border-white bg-emerald-500 dark:border-[#181613]" />
                            </div>
                            <div>
                                <div className="font-serif text-sm font-semibold tracking-tight text-stone-900 dark:text-white">
                                    GrandStay AI Concierge
                                </div>
                                <div className="text-[10px] font-medium text-stone-500 dark:text-stone-400">
                                    24/7 Live Suite &amp; Booking Assistant
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-0.5">
                            {messages.length > 0 && (
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    disabled={sending}
                                    title="Start new chat"
                                    aria-label="Start new chat"
                                    className="flex h-7 w-7 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
                                >
                                    <RotateCcw className="h-3.5 w-3.5" />
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={() => setExpanded((prev) => !prev)}
                                title={
                                    expanded ? 'Compact view' : 'Expand view'
                                }
                                aria-label={
                                    expanded ? 'Compact view' : 'Expand view'
                                }
                                className="hidden h-7 w-7 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-900 sm:flex dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
                            >
                                {expanded ? (
                                    <Minimize2 className="h-3.5 w-3.5" />
                                ) : (
                                    <Maximize2 className="h-3.5 w-3.5" />
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                aria-label="Close AI Concierge"
                                className="flex h-7 w-7 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    </div>

                    {/* Messages */}
                    <div
                        ref={scrollRef}
                        className="flex-1 space-y-3 overflow-y-auto p-3"
                    >
                        {loadingHistory && messages.length === 0 ? (
                            <div className="flex h-full items-center justify-center text-xs text-stone-400">
                                <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#B5893D]" />
                                Loading concierge...
                            </div>
                        ) : messages.length === 0 ? (
                            <div className="flex h-full flex-col items-center justify-center px-2 text-center">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B5893D]/30 bg-[#B5893D]/10 text-[#916B29] dark:border-[#D4AD63]/30 dark:text-[#E6C580]">
                                    <Sparkles className="h-4 w-4" />
                                </div>
                                <h3 className="mt-2.5 font-serif text-lg font-medium text-stone-900 dark:text-white">
                                    How may we assist your stay?
                                </h3>
                                <p className="mt-1 max-w-[260px] text-[11px] leading-relaxed text-stone-500 dark:text-stone-400">
                                    Ask about live room availability, nightly
                                    rates, destinations across Cambodia, or
                                    included resort perks.
                                </p>
                                <div className="mt-3.5 flex w-full flex-col gap-1.5">
                                    {quickPrompts.map((prompt) => (
                                        <button
                                            key={prompt}
                                            type="button"
                                            onClick={() => sendMessage(prompt)}
                                            className="group flex items-center justify-between rounded-xl border border-stone-200 bg-[#FAF8F5] px-3 py-2 text-left text-[11px] font-medium text-stone-700 transition hover:border-[#B5893D] hover:bg-white hover:text-[#916B29] dark:border-stone-800 dark:bg-[#12100E] dark:text-stone-300 dark:hover:border-[#D4AD63] dark:hover:bg-[#191714] dark:hover:text-[#E6C580]"
                                        >
                                            <span>{prompt}</span>
                                            <ArrowUpRight className="h-3 w-3 shrink-0 text-stone-400 transition group-hover:text-[#B5893D] dark:group-hover:text-[#D4AD63]" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            messages.map((msg) => {
                                const isUser = msg.sender === 'user';
                                const rooms = msg.metadata?.rooms ?? [];
                                const suggested =
                                    msg.metadata?.suggested_prompts ?? [];

                                return (
                                    <div
                                        key={msg.id}
                                        className={`flex gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                                    >
                                        {!isUser && (
                                            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#B5893D]/30 bg-[#B5893D]/10 text-[#916B29] dark:border-[#D4AD63]/30 dark:text-[#E6C580]">
                                                <Bot className="h-3 w-3" />
                                            </div>
                                        )}

                                        <div
                                            className={`max-w-[85%] space-y-1.5 ${isUser ? 'items-end' : 'items-start'}`}
                                        >
                                            <div
                                                className={`rounded-2xl px-3 py-2 text-[11.5px] leading-relaxed ${
                                                    isUser
                                                        ? 'rounded-tr-sm bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                                        : 'rounded-tl-sm border border-stone-200/80 bg-[#FAF8F5] text-stone-800 dark:border-stone-800 dark:bg-[#12100E] dark:text-stone-200'
                                                }`}
                                            >
                                                {isUser ? (
                                                    <p className="whitespace-pre-wrap">
                                                        {msg.message}
                                                    </p>
                                                ) : (
                                                    <FormattedMessage
                                                        text={msg.message}
                                                    />
                                                )}
                                            </div>

                                            {rooms.length > 0 && (
                                                <div className="space-y-2 pt-0.5">
                                                    {rooms.map((room) => {
                                                        const imgSrc =
                                                            resolveImage(
                                                                room.image_path,
                                                            );
                                                        return (
                                                            <Link
                                                                key={room.id}
                                                                href={`/suites/${room.id}`}
                                                                onClick={() =>
                                                                    setOpen(
                                                                        false,
                                                                    )
                                                                }
                                                                className="group flex overflow-hidden rounded-xl border border-stone-200 bg-white transition hover:border-[#B5893D] hover:shadow-sm dark:border-stone-800 dark:bg-[#191714] dark:hover:border-[#D4AD63]"
                                                            >
                                                                {imgSrc && (
                                                                    <img
                                                                        src={
                                                                            imgSrc
                                                                        }
                                                                        alt={
                                                                            room.room_name
                                                                        }
                                                                        className="h-20 w-20 shrink-0 object-cover transition-transform duration-300 group-hover:scale-105"
                                                                    />
                                                                )}
                                                                <div className="flex min-w-0 flex-1 flex-col justify-between p-2.5">
                                                                    <div>
                                                                        <div className="flex items-center justify-between gap-1">
                                                                            <span className="font-mono text-[10px] font-semibold text-[#916B29] dark:text-[#E6C580]">
                                                                                #
                                                                                {
                                                                                    room.room_number
                                                                                }
                                                                            </span>
                                                                            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#916B29] dark:text-[#E6C580]">
                                                                                View
                                                                                &amp;
                                                                                Book
                                                                                <ArrowUpRight className="h-3 w-3" />
                                                                            </span>
                                                                        </div>
                                                                        <div className="truncate text-xs font-semibold text-stone-900 dark:text-white">
                                                                            {
                                                                                room.room_name
                                                                            }
                                                                        </div>
                                                                        <div className="mt-0.5 flex items-center gap-1 text-[10.5px] text-stone-500">
                                                                            <MapPin className="h-2.5 w-2.5 shrink-0" />
                                                                            <span className="truncate">
                                                                                {
                                                                                    room.destination
                                                                                }
                                                                                {room.size_sqm
                                                                                    ? ` · ${room.size_sqm} m²`
                                                                                    : ''}
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                    <div className="mt-1 font-mono text-[11px] font-semibold text-stone-900 dark:text-white">
                                                                        $
                                                                        {room.price_per_night.toFixed(
                                                                            0,
                                                                        )}
                                                                        <span className="font-sans text-[10px] font-normal text-stone-400">
                                                                            /night
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            )}

                                            {suggested.length > 0 && (
                                                <div className="flex flex-wrap gap-1 pt-0.5">
                                                    {suggested.map((chip) => (
                                                        <button
                                                            key={chip}
                                                            type="button"
                                                            disabled={sending}
                                                            onClick={() =>
                                                                sendMessage(
                                                                    chip,
                                                                )
                                                            }
                                                            className="rounded-full border border-[#B5893D]/35 bg-[#B5893D]/8 px-2 py-0.5 text-[10px] font-medium text-[#916B29] transition hover:bg-[#B5893D]/15 disabled:opacity-50 dark:border-[#D4AD63]/35 dark:text-[#E6C580]"
                                                        >
                                                            {chip}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}

                                            {msg.created_at && (
                                                <div
                                                    className={`text-[9.5px] text-stone-400 ${isUser ? 'text-right' : 'text-left'}`}
                                                >
                                                    {msg.created_at}
                                                </div>
                                            )}
                                        </div>

                                        {isUser && (
                                            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-200">
                                                <UserIcon className="h-3 w-3" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })
                        )}

                        {sending && (
                            <div className="flex items-center gap-2">
                                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#B5893D]/30 bg-[#B5893D]/10 text-[#916B29] dark:border-[#D4AD63]/30 dark:text-[#E6C580]">
                                    <Bot className="h-3 w-3" />
                                </div>
                                <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-sm border border-stone-200/80 bg-[#FAF8F5] px-3 py-1.5 text-[11.5px] text-stone-500 dark:border-stone-800 dark:bg-[#12100E] dark:text-stone-400">
                                    <Loader2 className="h-3 w-3 animate-spin text-[#B5893D]" />
                                    <span>Checking live availability...</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {error && (
                        <div className="border-t border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-[11px] text-rose-700 dark:text-rose-300">
                            {error}
                        </div>
                    )}

                    {/* Input */}
                    <div className="border-t border-stone-200 bg-white px-3 pt-2 pb-1.5 dark:border-stone-800 dark:bg-[#181613]">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                sendMessage();
                            }}
                            className="flex items-center gap-2"
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask about suites, dates, rates, or perks..."
                                disabled={sending}
                                className="h-9 flex-1 rounded-full border border-stone-200 bg-[#FAF8F5] px-3.5 text-[11.5px] text-stone-900 outline-none focus:border-[#B5893D] disabled:opacity-60 dark:border-stone-700 dark:bg-[#12100E] dark:text-white dark:focus:border-[#D4AD63]"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || sending}
                                aria-label="Send message"
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B5893D] text-white transition hover:bg-[#916B29] disabled:opacity-50 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                            >
                                <Send className="h-3.5 w-3.5" />
                            </button>
                        </form>
                        <div className="mt-1 text-center text-[9px] leading-tight text-stone-400">
                            Powered by Gemini AI · Live GrandStay inventory
                        </div>
                    </div>
                </div>
            )}

            {/* Floating Bottom-Right AI Trigger Button */}
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-label={open ? 'Close AI Concierge' : 'Open AI Concierge'}
                title="GrandStay AI Concierge"
                className="group fixed right-6 bottom-6 z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#B5893D]/45 bg-stone-900 text-[#E6C580] shadow-[0_10px_28px_rgba(17,16,14,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-[0_14px_32px_rgba(181,137,61,0.35)] dark:border-[#D4AD63]/50 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
            >
                {open ? (
                    <X className="h-5 w-5" />
                ) : (
                    <>
                        <Sparkles className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-stone-900 bg-emerald-500 dark:border-[#D4AD63]" />
                        </span>
                    </>
                )}
            </button>
        </>
    );
}
