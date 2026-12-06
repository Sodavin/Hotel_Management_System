import { Head, Link, useForm, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Building2,
    CheckCircle2,
    ChevronDown,
    Clock,
    Compass,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    Send,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import InputError from '@/components/input-error';
import { ScrollRevealSection } from '@/components/hotel/scroll-reveal-section';
import { Spinner } from '@/components/ui/spinner';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';
import { login, register } from '@/routes';

const HERO_IMAGE =
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=75';

const CONTACT_CHANNELS = [
    {
        icon: Phone,
        label: '24/7 Reservations Desk',
        value: '+855 23 999 888',
        detail: 'Direct assistance for bookings, transfers, and VIP requests.',
        href: 'tel:+85523999888',
    },
    {
        icon: Mail,
        label: 'Guest Concierge Email',
        value: 'concierge@grandstay.com',
        detail: 'Replies within 2 hours from our central hospitality team.',
        href: 'mailto:concierge@grandstay.com',
    },
    {
        icon: MapPin,
        label: 'Flagship Address',
        value: 'Preah Sisowath Quay, Phnom Penh',
        detail: 'Daun Penh Riverfront District, Kingdom of Cambodia.',
        href: '/destinations',
    },
    {
        icon: Clock,
        label: 'Check-In & Settlement',
        value: '2:00 PM / 12:00 PM',
        detail: 'Accepts ABA KHQR, Visa, Mastercard, Wing Pay & Cash.',
        href: '/suites',
    },
];

const PROPERTY_DESKS = [
    {
        city: 'Phnom Penh',
        property: 'GrandStay Riverside Palace',
        address: 'Preah Sisowath Quay, Daun Penh, Phnom Penh',
        phone: '+855 23 999 801',
        highlights:
            'Riverside flagship, airport limousine & Royal Palace tours',
    },
    {
        city: 'Siem Reap',
        property: 'GrandStay Angkor Pavilions',
        address: 'Charles de Gaulle Blvd, Svay Dangkum, Siem Reap',
        phone: '+855 63 999 802',
        highlights: 'Complimentary sunrise Angkor Wat temple shuttle & guides',
    },
    {
        city: 'Sihanoukville',
        property: 'GrandStay Ream Beachfront',
        address: 'Otres Coast Road, Prey Nob, Sihanoukville',
        phone: '+855 34 999 803',
        highlights: 'Private island speedboat charters & coastal dining',
    },
    {
        city: 'Kampot',
        property: 'GrandStay Pepper Trail Sanctuary',
        address: 'Kampong Bay Riverside, Krong Kampot',
        phone: '+855 33 999 804',
        highlights: 'Bokor highlands excursions & organic pepper farm visits',
    },
    {
        city: 'Battambang',
        property: 'GrandStay Colonial Residence',
        address: 'Street 1, Sangkae River Quarter, Battambang',
        phone: '+855 53 999 805',
        highlights: 'Heritage bicycle trails & curated Khmer arts evenings',
    },
    {
        city: 'Kep',
        property: 'GrandStay Shoreline Villas',
        address: 'Kep Beach Promenade, Krong Kep',
        phone: '+855 36 999 806',
        highlights: 'Crab Market tasting tables & Koh Tonsay island ferry',
    },
];

const INQUIRY_TOPICS = [
    'Suite & Villa Reservation',
    'Airport or Angkor Temple Transfer',
    'Spa, Golf & Wellness Booking',
    'Private Dining & Events',
    'Existing Booking Modification',
];

const FAQS = [
    {
        question: 'What are standard check-in and check-out times?',
        answer: 'Check-in begins at 2:00 PM and check-out is until 12:00 PM across all six GrandStay properties. Early arrival and late departure can be arranged subject to suite availability.',
    },
    {
        question: 'Which payment methods are supported for reservations?',
        answer: 'We support instant checkout with ABA KHQR, major credit cards (Visa and Mastercard), Wing Pay, as well as Pay at Hotel on arrival.',
    },
    {
        question: 'Do you arrange airport pickups and Angkor temple transport?',
        answer: 'Yes. Every sanctuary offers private chauffeur transfers from Techo / Phnom Penh, Siem Reap-Angkor, and Sihanoukville airports, plus complimentary sunrise temple shuttles in Siem Reap.',
    },
    {
        question: 'Can I modify or check my booking status online?',
        answer: 'Signed-in guests can view receipts, check booking status, or cancel eligible stays directly from My Bookings, or ask our 24/7 Gemini AI Concierge anytime.',
    },
];

const INITIAL_FORM = {
    name: '',
    email: '',
    phone: '',
    destination: 'Phnom Penh',
    topic: INQUIRY_TOPICS[0],
    dates: '',
    message: '',
};

export default function ContactPage({ submittedInquiry = null }) {
    const { auth } = usePage().props;
    const [heroLoaded, setHeroLoaded] = useState(false);
    const [dismissedConfirmation, setDismissedConfirmation] = useState(false);
    const [openFaq, setOpenFaq] = useState(0);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: auth?.user?.name ?? INITIAL_FORM.name,
        email: auth?.user?.email ?? INITIAL_FORM.email,
        phone: auth?.user?.phone ?? INITIAL_FORM.phone,
        destination: INITIAL_FORM.destination,
        topic: INITIAL_FORM.topic,
        dates: INITIAL_FORM.dates,
        message: INITIAL_FORM.message,
    });

    const showConfirmation =
        Boolean(submittedInquiry) && !dismissedConfirmation;

    const handleSubmit = (e) => {
        e.preventDefault();
        setDismissedConfirmation(false);
        post('/contact', {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(
                    'Your inquiry has been saved and routed to our hospitality desk.',
                );
                reset('dates', 'message');
            },
            onError: () => {
                toast.error('Please review the highlighted inquiry fields.');
            },
        });
    };

    return (
        <HotelLayout transparentNavbar>
            <Head title="Contact & Hospitality Desk" />

            {/* 1. HERO SECTION */}
            <section className="relative flex min-h-[62vh] items-center justify-center overflow-hidden pt-28 pb-14">
                {!heroLoaded && (
                    <div
                        aria-hidden="true"
                        className="animate-shimmer absolute inset-0 rounded-none"
                    />
                )}
                <img
                    src={HERO_IMAGE}
                    alt="GrandStay Cambodia evening courtyard and hospitality desk"
                    onLoad={() => setHeroLoaded(true)}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${heroLoaded ? 'opacity-100' : 'opacity-0'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#11100E]/95" />

                <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
                    <div className="animate-fade-in-up stagger-1 inline-flex items-center gap-2 rounded-full border border-[#E6C580]/40 bg-black/40 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#F3D89B] uppercase backdrop-blur-md">
                        <Phone className="h-3.5 w-3.5" />
                        <span>24/7 Hospitality Desk</span>
                    </div>

                    <h1 className="animate-fade-in-up stagger-2 mx-auto mt-6 max-w-4xl font-serif text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-6xl">
                        At Your{' '}
                        <span className="text-[#E6C580] italic">Service</span>{' '}
                        Across Cambodia
                    </h1>

                    <p className="animate-fade-in-up stagger-3 mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
                        Reach our reservations specialists for bespoke suite
                        arrangements, private transfers, wellness scheduling, or
                        instant assistance with any upcoming stay.
                    </p>

                    <div className="animate-fade-in-up stagger-4 mt-8 flex flex-wrap justify-center gap-3">
                        <a
                            href="#inquiry-form"
                            className="inline-flex items-center gap-2 rounded-full bg-[#D4AD63] px-6 py-3 text-xs font-semibold tracking-wider text-stone-950 uppercase transition hover:bg-[#e2bd74]"
                        >
                            <span>Send Concierge Inquiry</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                        <Link
                            href="/concierge"
                            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-md transition hover:bg-white/15"
                        >
                            <Sparkles className="h-3.5 w-3.5 text-[#E6C580]" />
                            <span>Chat With Gemini AI</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* 2. DIRECT CONTACT CHANNELS */}
            <section className="border-b border-stone-200/80 bg-white/80 py-10 dark:border-stone-800/80 dark:bg-[#161411]">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
                    {CONTACT_CHANNELS.map((channel) => {
                        const Icon = channel.icon;
                        const isExternal =
                            channel.href.startsWith('mailto:') ||
                            channel.href.startsWith('tel:');
                        const cardBody = (
                            <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-5 transition hover:border-[#B5893D]/50 dark:border-stone-800 dark:bg-[#1B1814] dark:hover:border-[#D4AD63]/50">
                                <div>
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B5893D]/12 text-[#B5893D] dark:bg-[#D4AD63]/15 dark:text-[#E6C580]">
                                        <Icon className="h-4.5 w-4.5" />
                                    </div>
                                    <div className="mt-4 text-[11px] font-semibold tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                                        {channel.label}
                                    </div>
                                    <div className="mt-1 font-serif text-xl font-medium text-stone-900 dark:text-white">
                                        {channel.value}
                                    </div>
                                    <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                                        {channel.detail}
                                    </p>
                                </div>
                            </div>
                        );

                        return isExternal ? (
                            <a key={channel.label} href={channel.href}>
                                {cardBody}
                            </a>
                        ) : (
                            <Link key={channel.label} href={channel.href}>
                                {cardBody}
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* 3. INQUIRY FORM + INSTANT CONCIERGE SHORTCUTS */}
            <ScrollRevealSection
                id="inquiry-form"
                className="py-20 lg:py-24"
                minHeightClass="min-h-[540px]"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        {/* Form Card */}
                        <div className="lg:col-span-7">
                            <div className="rounded-3xl border border-stone-200/90 bg-white p-7 shadow-sm sm:p-10 dark:border-stone-800 dark:bg-[#161411]">
                                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                    Direct Message
                                </span>
                                <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                                    Plan Your Stay With Us
                                </h2>
                                <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                                    Share your preferred destination, dates, or
                                    special arrangements and a dedicated host
                                    will follow up shortly.
                                </p>

                                {showConfirmation && submittedInquiry ? (
                                    <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                                        <div className="flex items-start gap-3">
                                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                            <div>
                                                <div className="font-serif text-2xl font-medium text-stone-900 dark:text-white">
                                                    Inquiry Logged (
                                                    {submittedInquiry.reference}
                                                    )
                                                </div>
                                                <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                                                    Thank you,{' '}
                                                    <span className="font-semibold">
                                                        {submittedInquiry.name}
                                                    </span>
                                                    . Our{' '}
                                                    <span className="font-semibold">
                                                        {
                                                            submittedInquiry.destination
                                                        }
                                                    </span>{' '}
                                                    concierge desk will respond
                                                    to{' '}
                                                    <span className="font-mono text-xs">
                                                        {submittedInquiry.email}
                                                    </span>{' '}
                                                    regarding{' '}
                                                    <span className="font-medium">
                                                        {submittedInquiry.topic}
                                                    </span>
                                                    .
                                                </p>
                                                <div className="mt-5 flex flex-wrap gap-3">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setDismissedConfirmation(
                                                                true,
                                                            )
                                                        }
                                                        className="rounded-full bg-stone-900 px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#e5be74]"
                                                    >
                                                        Send Another Inquiry
                                                    </button>
                                                    <Link
                                                        href="/concierge"
                                                        className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-5 py-2.5 text-xs font-semibold tracking-wider text-stone-700 uppercase transition hover:border-stone-500 dark:border-stone-700 dark:text-stone-200"
                                                    >
                                                        <Sparkles className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                                                        <span>
                                                            Ask AI Concierge Now
                                                        </span>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <form
                                        onSubmit={handleSubmit}
                                        className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2"
                                    >
                                        <div>
                                            <label
                                                htmlFor="contact-name"
                                                className="block text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                            >
                                                Full Name
                                            </label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                required
                                                value={data.name}
                                                onChange={(e) =>
                                                    setData(
                                                        'name',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Sokha Chan"
                                                className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#B5893D] focus:ring-2 focus:ring-[#B5893D]/20 focus:outline-none dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:focus:border-[#D4AD63]"
                                            />
                                            <InputError
                                                message={errors.name}
                                                className="mt-1"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-email"
                                                className="block text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                            >
                                                Email Address
                                            </label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                required
                                                value={data.email}
                                                onChange={(e) =>
                                                    setData(
                                                        'email',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="guest@example.com"
                                                className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#B5893D] focus:ring-2 focus:ring-[#B5893D]/20 focus:outline-none dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:focus:border-[#D4AD63]"
                                            />
                                            <InputError
                                                message={errors.email}
                                                className="mt-1"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-phone"
                                                className="block text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                            >
                                                Phone / Telegram (Optional)
                                            </label>
                                            <input
                                                id="contact-phone"
                                                type="tel"
                                                value={data.phone}
                                                onChange={(e) =>
                                                    setData(
                                                        'phone',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="+855 12 345 678"
                                                className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#B5893D] focus:ring-2 focus:ring-[#B5893D]/20 focus:outline-none dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:focus:border-[#D4AD63]"
                                            />
                                            <InputError
                                                message={errors.phone}
                                                className="mt-1"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-destination"
                                                className="block text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                            >
                                                Destination Sanctuary
                                            </label>
                                            <select
                                                id="contact-destination"
                                                value={data.destination}
                                                onChange={(e) =>
                                                    setData(
                                                        'destination',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-sm text-stone-900 focus:border-[#B5893D] focus:ring-2 focus:ring-[#B5893D]/20 focus:outline-none dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:focus:border-[#D4AD63]"
                                            >
                                                {PROPERTY_DESKS.map((desk) => (
                                                    <option
                                                        key={desk.city}
                                                        value={desk.city}
                                                    >
                                                        {desk.city} &mdash;{' '}
                                                        {desk.property}
                                                    </option>
                                                ))}
                                                <option value="All Properties">
                                                    Multi-Destination Itinerary
                                                </option>
                                            </select>
                                            <InputError
                                                message={errors.destination}
                                                className="mt-1"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-topic"
                                                className="block text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                            >
                                                Inquiry Type
                                            </label>
                                            <select
                                                id="contact-topic"
                                                value={data.topic}
                                                onChange={(e) =>
                                                    setData(
                                                        'topic',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-sm text-stone-900 focus:border-[#B5893D] focus:ring-2 focus:ring-[#B5893D]/20 focus:outline-none dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:focus:border-[#D4AD63]"
                                            >
                                                {INQUIRY_TOPICS.map((topic) => (
                                                    <option
                                                        key={topic}
                                                        value={topic}
                                                    >
                                                        {topic}
                                                    </option>
                                                ))}
                                            </select>
                                            <InputError
                                                message={errors.topic}
                                                className="mt-1"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-dates"
                                                className="block text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                            >
                                                Preferred Stay Dates (Optional)
                                            </label>
                                            <input
                                                id="contact-dates"
                                                type="text"
                                                value={data.dates}
                                                onChange={(e) =>
                                                    setData(
                                                        'dates',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="e.g. Dec 20 - Dec 24, 2 guests"
                                                className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#B5893D] focus:ring-2 focus:ring-[#B5893D]/20 focus:outline-none dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:focus:border-[#D4AD63]"
                                            />
                                            <InputError
                                                message={errors.dates}
                                                className="mt-1"
                                            />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label
                                                htmlFor="contact-message"
                                                className="block text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                            >
                                                How Can We Assist?
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                rows={4}
                                                required
                                                value={data.message}
                                                onChange={(e) =>
                                                    setData(
                                                        'message',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Tell us about your preferred suite category, airport pickup, temple guide, or wellness booking..."
                                                className="mt-2 w-full rounded-xl border border-stone-200 bg-[#FAF8F5]/70 p-3.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#B5893D] focus:ring-2 focus:ring-[#B5893D]/20 focus:outline-none dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:focus:border-[#D4AD63]"
                                            />
                                            <InputError
                                                message={errors.message}
                                                className="mt-1"
                                            />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-6 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#B5893D] disabled:opacity-60 sm:w-auto dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#e5be74]"
                                            >
                                                {processing ? (
                                                    <Spinner />
                                                ) : (
                                                    <Send className="h-3.5 w-3.5" />
                                                )}
                                                <span>Send Inquiry</span>
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* Sidebar Cards */}
                        <div className="flex flex-col gap-6 lg:col-span-5">
                            <div className="rounded-3xl border border-stone-800/80 bg-[#151311] p-7 text-stone-200 shadow-lg sm:p-8">
                                <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C580]/35 bg-[#D4AD63]/10 px-3 py-1 text-[11px] font-medium tracking-[0.18em] text-[#E6C580] uppercase">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    <span>Instant AI Concierge</span>
                                </div>
                                <h3 className="mt-4 font-serif text-2xl font-medium text-white">
                                    Need Immediate Suite Advice?
                                </h3>
                                <p className="mt-2.5 text-sm leading-relaxed text-stone-400">
                                    Chat directly with our Gemini AI Concierge
                                    to compare real-time nightly rates, check
                                    amenities, or match suites to your exact
                                    destination and group size.
                                </p>
                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Link
                                        href="/concierge"
                                        className="inline-flex items-center gap-2 rounded-full bg-[#D4AD63] px-5 py-2.5 text-xs font-semibold tracking-wider text-stone-950 uppercase transition hover:bg-[#e4be74]"
                                    >
                                        <MessageSquare className="h-3.5 w-3.5" />
                                        <span>Launch AI Concierge</span>
                                    </Link>
                                    <Link
                                        href="/suites"
                                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-white/10"
                                    >
                                        <span>Browse Suites</span>
                                    </Link>
                                </div>
                            </div>

                            <div className="rounded-3xl border border-stone-200/90 bg-white p-7 dark:border-stone-800 dark:bg-[#161411]">
                                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                    <ShieldCheck className="h-4 w-4" />
                                    <span>Guest Member Portal</span>
                                </div>
                                <h3 className="mt-3 font-serif text-2xl font-medium text-stone-900 dark:text-white">
                                    Manage Reservations &amp; Receipts
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                                    Already reserved a sanctuary? Sign in to
                                    download KHQR or Visa receipts, inspect
                                    upcoming stays, or request adjustments.
                                </p>
                                <div className="mt-5 flex flex-wrap gap-3">
                                    <Link
                                        href={login()}
                                        className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-stone-800 dark:bg-stone-800 dark:hover:bg-stone-700"
                                    >
                                        <span>Guest Sign In</span>
                                    </Link>
                                    <Link
                                        href={register()}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-5 py-2.5 text-xs font-semibold tracking-wider text-stone-700 uppercase transition hover:border-stone-500 dark:border-stone-700 dark:text-stone-200"
                                    >
                                        <span>Create Account</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 4. ALL 6 CAMBODIA PROPERTY DESKS */}
            <ScrollRevealSection
                className="border-y border-stone-200/80 bg-[#F3EFE7] py-20 lg:py-24 dark:border-stone-800/80 dark:bg-[#161411]"
                minHeightClass="min-h-[420px]"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                <Building2 className="h-3.5 w-3.5" />
                                <span>Sanctuary Directory</span>
                            </span>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                                Regional Concierge Desks
                            </h2>
                        </div>
                        <Link
                            href="/destinations"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B5893D] uppercase hover:underline dark:text-[#D4AD63]"
                        >
                            <Compass className="h-3.5 w-3.5" />
                            <span>Explore Destination Guides</span>
                        </Link>
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {PROPERTY_DESKS.map((desk) => (
                            <div
                                key={desk.city}
                                className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-stone-800 dark:bg-[#191714]"
                            >
                                <div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                            {desk.city}
                                        </span>
                                        <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                                            {desk.phone}
                                        </span>
                                    </div>
                                    <h3 className="mt-2 font-serif text-xl font-medium text-stone-900 dark:text-white">
                                        {desk.property}
                                    </h3>
                                    <p className="mt-2 flex items-start gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                        <span>{desk.address}</span>
                                    </p>
                                    <p className="mt-3 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                                        {desk.highlights}
                                    </p>
                                </div>

                                <div className="mt-5 border-t border-stone-100 pt-4 dark:border-stone-800">
                                    <Link
                                        href={`/suites?destination=${encodeURIComponent(desk.city)}`}
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-stone-900 uppercase transition hover:text-[#B5893D] dark:text-stone-100 dark:hover:text-[#D4AD63]"
                                    >
                                        <span>View {desk.city} Suites</span>
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 5. FREQUENTLY ASKED QUESTIONS */}
            <section className="py-20 lg:py-24">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            Essential Information
                        </span>
                        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                            Guest Desk Questions
                        </h2>
                    </div>

                    <div className="mt-10 space-y-3">
                        {FAQS.map((item, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div
                                    key={item.question}
                                    className="rounded-2xl border border-stone-200/90 bg-white dark:border-stone-800 dark:bg-[#161411]"
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenFaq(isOpen ? -1 : idx)
                                        }
                                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                                    >
                                        <span className="font-serif text-lg font-medium text-stone-900 dark:text-white">
                                            {item.question}
                                        </span>
                                        <ChevronDown
                                            className={`h-4 w-4 shrink-0 text-stone-500 transition-transform ${isOpen ? 'rotate-180 text-[#B5893D] dark:text-[#D4AD63]' : ''}`}
                                        />
                                    </button>
                                    {isOpen && (
                                        <div className="border-t border-stone-100 px-6 py-4 text-sm leading-relaxed text-stone-600 dark:border-stone-800 dark:text-stone-400">
                                            {item.answer}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </HotelLayout>
    );
}
