import { Head, Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    Bot,
    Loader2,
    MapPin,
    RotateCcw,
    Send,
    Sparkles,
    User as UserIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';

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

export default function ConciergePage({
    conversationId: initialConversationId,
    messages: initialMessages = [],
    quickPrompts = [],
}) {
    const [conversationId, setConversationId] = useState(initialConversationId);
    const [messages, setMessages] = useState(initialMessages);
    const [input, setInput] = useState('');
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, sending]);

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
            }
        } catch {
            // Ignore reset network errors
        }
    };

    return (
        <HotelLayout>
            <Head title="24/7 AI Concierge" />

            <section className="min-h-screen bg-[#FAF8F5] pt-24 pb-12 dark:bg-[#0E0C0A]">
                <div className="mx-auto flex max-w-4xl flex-col px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                <Sparkles className="h-3.5 w-3.5" />
                                <span>Powered by Gemini AI</span>
                            </div>
                            <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                                GrandStay 24/7 Concierge
                            </h1>
                        </div>

                        {messages.length > 0 && (
                            <button
                                type="button"
                                onClick={handleReset}
                                disabled={sending}
                                className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-[#B5893D] hover:text-[#916B29] disabled:opacity-50 dark:border-stone-700 dark:bg-[#181613] dark:text-stone-200 dark:hover:border-[#D4AD63] dark:hover:text-[#E6C580]"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>New Chat</span>
                            </button>
                        )}
                    </div>

                    {/* Chat Container */}
                    <div className="flex h-[68vh] min-h-[460px] flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-[#181613]">
                        {/* Messages Area */}
                        <div
                            ref={scrollRef}
                            className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6"
                        >
                            {messages.length === 0 ? (
                                <div className="flex h-full flex-col items-center justify-center text-center">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B5893D]/30 bg-[#B5893D]/10 text-[#916B29] dark:border-[#D4AD63]/30 dark:bg-[#D4AD63]/10 dark:text-[#E6C580]">
                                        <Sparkles className="h-6 w-6" />
                                    </div>
                                    <h2 className="mt-4 font-serif text-2xl font-medium text-stone-900 dark:text-white">
                                        How may we assist your stay?
                                    </h2>
                                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                                        Ask about available rooms &amp; suites
                                        across Cambodia, pricing, included
                                        wellness perks, or personalized
                                        recommendations.
                                    </p>

                                    <div className="mt-6 grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
                                        {quickPrompts.map((prompt) => (
                                            <button
                                                key={prompt}
                                                type="button"
                                                onClick={() =>
                                                    sendMessage(prompt)
                                                }
                                                className="rounded-xl border border-stone-200 bg-[#FAF8F5] px-3.5 py-2.5 text-left text-xs font-medium text-stone-700 transition hover:border-[#B5893D] hover:text-[#916B29] dark:border-stone-800 dark:bg-[#12100E] dark:text-stone-300 dark:hover:border-[#D4AD63] dark:hover:text-[#E6C580]"
                                            >
                                                {prompt}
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
                                            className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                                        >
                                            {!isUser && (
                                                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B5893D]/30 bg-[#B5893D]/10 text-[#916B29] dark:border-[#D4AD63]/30 dark:bg-[#D4AD63]/10 dark:text-[#E6C580]">
                                                    <Bot className="h-4 w-4" />
                                                </div>
                                            )}

                                            <div
                                                className={`max-w-[85%] space-y-2.5 ${isUser ? 'items-end' : 'items-start'}`}
                                            >
                                                <div
                                                    className={`rounded-2xl px-4 py-2.5 text-xs leading-relaxed whitespace-pre-wrap sm:text-[13px] ${
                                                        isUser
                                                            ? 'bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                                            : 'border border-stone-200/80 bg-[#FAF8F5] text-stone-800 dark:border-stone-800 dark:bg-[#12100E] dark:text-stone-200'
                                                    }`}
                                                >
                                                    {msg.message}
                                                </div>

                                                {/* Recommended Suite Cards */}
                                                {rooms.length > 0 && (
                                                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                                        {rooms.map((room) => {
                                                            const imgSrc =
                                                                resolveImage(
                                                                    room.image_path,
                                                                );
                                                            return (
                                                                <Link
                                                                    key={
                                                                        room.id
                                                                    }
                                                                    href={`/suites/${room.id}`}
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
                                                                            className="h-24 w-24 shrink-0 object-cover"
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
                                                                                <ArrowUpRight className="h-3.5 w-3.5 text-stone-400 transition group-hover:text-[#B5893D]" />
                                                                            </div>
                                                                            <div className="truncate text-xs font-semibold text-stone-900 dark:text-white">
                                                                                {
                                                                                    room.room_name
                                                                                }
                                                                            </div>
                                                                            <div className="mt-0.5 flex items-center gap-1 text-[10.5px] text-stone-500">
                                                                                <MapPin className="h-2.5 w-2.5" />
                                                                                <span className="truncate">
                                                                                    {
                                                                                        room.destination
                                                                                    }
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                        <div className="mt-1 font-mono text-xs font-semibold text-stone-900 dark:text-white">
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

                                                {/* Suggested Follow-up Chips */}
                                                {suggested.length > 0 && (
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {suggested.map(
                                                            (chip) => (
                                                                <button
                                                                    key={chip}
                                                                    type="button"
                                                                    disabled={
                                                                        sending
                                                                    }
                                                                    onClick={() =>
                                                                        sendMessage(
                                                                            chip,
                                                                        )
                                                                    }
                                                                    className="rounded-full border border-[#B5893D]/35 bg-[#B5893D]/8 px-3 py-1 text-[11px] font-medium text-[#916B29] transition hover:bg-[#B5893D]/15 disabled:opacity-50 dark:border-[#D4AD63]/35 dark:text-[#E6C580]"
                                                                >
                                                                    {chip}
                                                                </button>
                                                            ),
                                                        )}
                                                    </div>
                                                )}
                                            </div>

                                            {isUser && (
                                                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-200">
                                                    <UserIcon className="h-4 w-4" />
                                                </div>
                                            )}
                                        </div>
                                    );
                                })
                            )}

                            {sending && (
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B5893D]/30 bg-[#B5893D]/10 text-[#916B29] dark:border-[#D4AD63]/30 dark:bg-[#D4AD63]/10 dark:text-[#E6C580]">
                                        <Bot className="h-4 w-4" />
                                    </div>
                                    <div className="inline-flex items-center gap-2 rounded-2xl border border-stone-200/80 bg-[#FAF8F5] px-4 py-2.5 text-xs text-stone-500 dark:border-stone-800 dark:bg-[#12100E] dark:text-stone-400">
                                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B5893D]" />
                                        <span>
                                            Checking live availability...
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {error && (
                            <div className="border-t border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs text-rose-700 dark:text-rose-300">
                                {error}
                            </div>
                        )}

                        {/* Input Form */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                sendMessage();
                            }}
                            className="flex items-center gap-2.5 border-t border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-[#181613]"
                        >
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask about suites, destinations, rates, or hotel perks..."
                                disabled={sending}
                                className="h-10 flex-1 rounded-full border border-stone-200 bg-[#FAF8F5] px-4 text-xs text-stone-900 outline-none focus:border-[#B5893D] disabled:opacity-60 dark:border-stone-700 dark:bg-[#12100E] dark:text-white dark:focus:border-[#D4AD63]"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || sending}
                                aria-label="Send message"
                                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#B5893D] px-5 text-xs font-semibold text-white transition hover:bg-[#916B29] disabled:opacity-50 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                            >
                                <Send className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline">Send</span>
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </HotelLayout>
    );
}
