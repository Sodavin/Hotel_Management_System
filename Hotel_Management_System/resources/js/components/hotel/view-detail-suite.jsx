import { Link, router, usePage } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    Bath,
    BedDouble,
    CalendarDays,
    Check,
    ChevronLeft,
    ChevronRight,
    Clock,
    Coffee,
    CreditCard,
    Dumbbell,
    Expand,
    Heart,
    House,
    MapPin,
    Minus,
    Plus,
    QrCode,
    Quote,
    Refrigerator,
    Share2,
    ShieldCheck,
    Smartphone,
    Sparkles,
    Star,
    Tv,
    Users,
    Utensils,
    Wallet,
    WashingMachine,
    Wifi,
    Wind,
    X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
    DatePickerInput,
    addDaysToDateString,
    diffNights,
    formatLocalDate,
} from '@/components/hotel/calendar';
import { RoomPreviewCard } from '@/components/hotel/room-preview-card';
import { handleBackToSuites } from '@/lib/scroll-restoration';

function getAmenityIcon(amenity) {
    const name = amenity.toLowerCase();

    if (name.includes('wifi') || name.includes('wi-fi')) return Wifi;
    if (name.includes('tv') || name.includes('television')) return Tv;
    if (
        name.includes('air conditioning') ||
        name.includes('air-condition') ||
        name.includes('aircon')
    ) {
        return Wind;
    }
    if (name.includes('coffee') || name.includes('tea')) return Coffee;
    if (name.includes('bath') || name.includes('shower')) return Bath;
    if (
        name.includes('fridge') ||
        name.includes('refrigerator') ||
        name.includes('mini bar') ||
        name.includes('minibar')
    ) {
        return Refrigerator;
    }
    if (name.includes('laundry') || name.includes('washing')) {
        return WashingMachine;
    }
    if (name.includes('gym') || name.includes('fitness')) return Dumbbell;
    if (
        name.includes('restaurant') ||
        name.includes('dining') ||
        name.includes('food')
    ) {
        return Utensils;
    }
    if (name.includes('bed')) return BedDouble;
    if (name.includes('safe') || name.includes('security')) return ShieldCheck;

    return Sparkles;
}

export function ViewDetailSuite({
    room,
    reviews = [],
    relatedRooms = [],
    bookedRanges = [],
}) {
    const { auth } = usePage().props;
    const authUser = auth?.user;

    const [activeImage, setActiveImage] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const [saved, setSaved] = useState(false);
    const [bookingModalOpen, setBookingModalOpen] = useState(false);
    const [bookingStep, setBookingStep] = useState(1);
    const [submitting, setSubmitting] = useState(false);
    const [bookingErrors, setBookingErrors] = useState({});
    const [guestName, setGuestName] = useState(authUser?.name || '');
    const [guestEmail, setGuestEmail] = useState(authUser?.email || '');
    const [guestPhone, setGuestPhone] = useState(authUser?.phone || '');
    const [specialRequests, setSpecialRequests] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('ABA KHQR');
    const [navHeight, setNavHeight] = useState(72);
    const [barHeight, setBarHeight] = useState(0);
    const barRef = useRef(null);

    const [todayStr] = useState(() => formatLocalDate(new Date()));
    const [checkIn, setCheckIn] = useState(todayStr);
    const [checkOut, setCheckOut] = useState(addDaysToDateString(todayStr, 2));
    const [adults, setAdults] = useState(
        Math.min(2, Math.max(1, Number(room.max_adults) || 2)),
    );
    const [children, setChildren] = useState(0);

    const maxAdults = Math.max(1, Number(room.max_adults) || 2);
    const maxChildren = Math.max(0, Number(room.max_children) || 0);
    const nights = Math.max(1, diffNights(checkIn, checkOut));
    const nightlyRate = Number(room.price_per_night || 0);
    const totalPrice = nightlyRate * nights;

    const amenities = Array.isArray(room.amenities) ? room.amenities : [];
    const rating = Number.isFinite(Number(room.rating))
        ? Number(room.rating)
        : 5;
    const reviewsCount = Number(room.reviews_count) || 0;

    const gallery = Array.isArray(room.images)
        ? room.images.filter(Boolean).slice(0, 8)
        : [];
    if (room.image_path && !gallery.includes(room.image_path)) {
        gallery.unshift(room.image_path);
    }
    const primaryImage = gallery[activeImage] ?? room.image_path;

    const roomType =
        room.room_type ||
        (room.room_category === 'suite' ? 'Suite' : 'Standard Room');

    const hasDateConflict = bookedRanges.some(
        (range) => checkIn < range.check_out && checkOut > range.check_in,
    );

    const openBookingModal = () => {
        setBookingErrors({});
        setBookingStep(1);
        setBookingModalOpen(true);
    };

    const handleBookingSubmit = (e) => {
        e.preventDefault();
        setSubmitting(true);
        setBookingErrors({});

        router.post(
            `/suites/${room.id}/book`,
            {
                check_in_date: checkIn,
                check_out_date: checkOut,
                adults_count: adults,
                children_count: children,
                guest_name: guestName,
                guest_email: guestEmail,
                guest_phone: guestPhone || null,
                special_requests: specialRequests || null,
                payment_method: paymentMethod,
            },
            {
                preserveScroll: true,
                onError: (errors) => {
                    setBookingErrors(errors);
                    if (
                        errors.check_in_date ||
                        errors.check_out_date ||
                        errors.guest_name ||
                        errors.guest_email
                    ) {
                        setBookingStep(1);
                    }
                    setSubmitting(false);
                },
                onFinish: () => setSubmitting(false),
            },
        );
    };

    const changeImage = (direction) => {
        if (!gallery.length) return;
        setActiveImage((current) =>
            direction === 'next'
                ? (current + 1) % gallery.length
                : (current - 1 + gallery.length) % gallery.length,
        );
    };

    const handleCheckInChange = (val) => {
        setCheckIn(val);
        if (diffNights(val, checkOut) < 1) {
            setCheckOut(addDaysToDateString(val, 1));
        }
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard unavailable
        }
    };

    useEffect(() => {
        const header = document.querySelector('header');
        if (!header) return;

        const updateHeight = () => {
            setNavHeight(Math.round(header.getBoundingClientRect().height));
        };
        updateHeight();

        const observer = new ResizeObserver(updateHeight);
        observer.observe(header);
        window.addEventListener('resize', updateHeight);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', updateHeight);
        };
    }, []);

    useEffect(() => {
        const bar = barRef.current;
        if (!bar) return;
        const updateBarHeight = () =>
            setBarHeight(Math.round(bar.getBoundingClientRect().height));
        updateBarHeight();
        const obs = new ResizeObserver(updateBarHeight);
        obs.observe(bar);
        return () => obs.disconnect();
    }, []);

    useEffect(() => {
        if (!lightboxOpen && !bookingModalOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                setLightboxOpen(false);
                setBookingModalOpen(false);
            }
            if (!lightboxOpen) return;
            if (e.key === 'ArrowRight') {
                setActiveImage((c) => (c + 1) % Math.max(1, gallery.length));
            }
            if (e.key === 'ArrowLeft') {
                setActiveImage(
                    (c) =>
                        (c - 1 + Math.max(1, gallery.length)) %
                        Math.max(1, gallery.length),
                );
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [lightboxOpen, bookingModalOpen, gallery.length]);

    return (
        <section
            style={{ paddingTop: `${navHeight}px` }}
            className="min-h-screen bg-[#FAF8F5] px-4 pb-16 text-stone-700 sm:px-6 lg:px-10 dark:bg-[#11100E] dark:text-stone-300"
        >
            <div className="mx-auto max-w-[1400px]">
                {/* TOP BAR: BACK + SHARE/SAVE */}
                <div
                    ref={barRef}
                    style={{ top: `${navHeight}px` }}
                    className="sticky z-30 -mx-4 mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/70 bg-[#FAF8F5]/92 px-4 py-2 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 dark:border-stone-800/70 dark:bg-[#11100E]/92"
                >
                    <Link
                        href="/suites"
                        onClick={handleBackToSuites}
                        className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-stone-500 transition hover:text-[#916B29] dark:text-stone-400 dark:hover:text-[#D4AD63]"
                    >
                        <ArrowLeft size={15} />
                        All rooms &amp; suites
                    </Link>

                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            onClick={handleCopyLink}
                            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-600 transition hover:border-[#B5893D] hover:text-[#B5893D] dark:border-stone-800 dark:bg-[#191714] dark:text-stone-300 dark:hover:border-[#D4AD63] dark:hover:text-[#D4AD63]"
                        >
                            {copied ? (
                                <>
                                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                                    <span>Copied</span>
                                </>
                            ) : (
                                <>
                                    <Share2 className="h-3.5 w-3.5" />
                                    <span>Share</span>
                                </>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => setSaved((prev) => !prev)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                                saved
                                    ? 'border-[#B5893D] bg-[#B5893D]/10 text-[#916B29] dark:border-[#D4AD63] dark:bg-[#D4AD63]/15 dark:text-[#E6C580]'
                                    : 'border-stone-200 bg-white text-stone-600 hover:border-[#B5893D] dark:border-stone-800 dark:bg-[#191714] dark:text-stone-300'
                            }`}
                        >
                            <Heart
                                className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                            />
                            <span>{saved ? 'Saved' : 'Save'}</span>
                        </button>
                    </div>
                </div>

                {/* HEADER */}
                <header className="mb-6 sm:mb-8">
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B5893D]/30 bg-[#B5893D]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#916B29] uppercase dark:border-[#D4AD63]/30 dark:bg-[#D4AD63]/10 dark:text-[#E6C580]">
                            <Sparkles className="h-3 w-3" />
                            {roomType}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400">
                            <MapPin className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                            {room.destination}, Cambodia
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-700 dark:text-stone-300">
                            <Star className="h-3.5 w-3.5 fill-[#C9A050] text-[#C9A050]" />
                            {rating.toFixed(1)}
                            {reviewsCount > 0 && (
                                <span className="text-stone-400">
                                    ({reviewsCount}{' '}
                                    {reviewsCount === 1 ? 'review' : 'reviews'})
                                </span>
                            )}
                        </span>
                    </div>

                    <h1 className="mt-2.5 font-serif text-4xl leading-tight font-medium tracking-tight text-stone-900 sm:text-5xl lg:text-6xl dark:text-white">
                        {room.room_name}
                    </h1>
                </header>

                {/* MAIN TWO COLUMN LAYOUT */}
                <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px] lg:gap-10 xl:grid-cols-[1fr_380px]">
                    {/* LEFT COLUMN: GALLERY + OVERVIEW + AMENITIES + POLICIES + REVIEWS */}
                    <div className="min-w-0 space-y-8">
                        {/* GALLERY */}
                        <div>
                            <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-200 dark:border-stone-800 dark:bg-stone-900">
                                {primaryImage ? (
                                    <img
                                        src={primaryImage}
                                        alt={room.room_name}
                                        onClick={() => setLightboxOpen(true)}
                                        className="h-full w-full cursor-zoom-in object-cover transition duration-700 group-hover:scale-[1.02]"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center">
                                        <BedDouble
                                            size={50}
                                            strokeWidth={1}
                                            className="text-[#B5893D] dark:text-[#D4AD63]"
                                        />
                                    </div>
                                )}

                                {/* COUNTER & EXPAND */}
                                {primaryImage && (
                                    <div className="absolute top-4 right-4 flex items-center gap-2">
                                        {gallery.length > 1 && (
                                            <span className="rounded-full bg-black/55 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                                                {activeImage + 1} /{' '}
                                                {gallery.length}
                                            </span>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setLightboxOpen(true)
                                            }
                                            aria-label="Expand gallery"
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-black/75"
                                        >
                                            <Expand className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                )}

                                {/* ARROWS */}
                                {gallery.length > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => changeImage('prev')}
                                            aria-label="Previous image"
                                            className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70"
                                        >
                                            <ChevronLeft className="h-5 w-5" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => changeImage('next')}
                                            aria-label="Next image"
                                            className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70"
                                        >
                                            <ChevronRight className="h-5 w-5" />
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* THUMBNAIL STRIP */}
                            {gallery.length > 1 && (
                                <div className="mt-3 grid grid-cols-4 gap-2.5 sm:grid-cols-6">
                                    {gallery.map((img, index) => (
                                        <button
                                            key={`${img}-${index}`}
                                            type="button"
                                            onClick={() =>
                                                setActiveImage(index)
                                            }
                                            aria-label={`View photo ${index + 1}`}
                                            className={`relative aspect-[16/10] overflow-hidden rounded-lg border-2 transition ${
                                                activeImage === index
                                                    ? 'border-[#B5893D] opacity-100 dark:border-[#D4AD63]'
                                                    : 'border-transparent opacity-60 hover:opacity-100'
                                            }`}
                                        >
                                            <img
                                                src={img}
                                                alt={`${room.room_name} view ${index + 1}`}
                                                loading="lazy"
                                                className="h-full w-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* DESCRIPTION */}
                        <div className="border-b border-stone-200/80 pb-7 dark:border-stone-800">
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                About This Sanctuary
                            </span>
                            <p className="mt-3 text-[15px] leading-[1.85] text-stone-600 sm:text-base dark:text-stone-400">
                                {room.description ||
                                    `Discover ${room.room_name}, a welcoming retreat in ${room.destination}, Cambodia. Thoughtfully designed for comfort and relaxation, this accommodation pairs contemporary Khmer craftsmanship with everything needed for an unhurried stay.`}
                            </p>

                            {/* QUICK ROOM FACTS */}
                            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                <div className="flex items-center gap-3 rounded-xl border border-stone-200/80 bg-white px-4 py-3 dark:border-stone-800 dark:bg-[#191714]">
                                    <Users className="h-4 w-4 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <div className="text-xs">
                                        <span className="block text-[10px] tracking-wider text-stone-400 uppercase">
                                            Capacity
                                        </span>
                                        <span className="font-medium text-stone-800 dark:text-stone-200">
                                            {maxAdults} Adults
                                            {maxChildren > 0
                                                ? `, ${maxChildren} Children`
                                                : ''}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 rounded-xl border border-stone-200/80 bg-white px-4 py-3 dark:border-stone-800 dark:bg-[#191714]">
                                    <BedDouble className="h-4 w-4 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <div className="text-xs">
                                        <span className="block text-[10px] tracking-wider text-stone-400 uppercase">
                                            Suite No.
                                        </span>
                                        <span className="font-medium text-stone-800 dark:text-stone-200">
                                            Room {room.room_number}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 rounded-xl border border-stone-200/80 bg-white px-4 py-3 dark:border-stone-800 dark:bg-[#191714]">
                                    <House className="h-4 w-4 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <div className="text-xs">
                                        <span className="block text-[10px] tracking-wider text-stone-400 uppercase">
                                            Location
                                        </span>
                                        <span className="font-medium text-stone-800 dark:text-stone-200">
                                            {room.destination || 'Cambodia'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* HIGHLIGHTS / AMENITIES */}
                        <div className="border-b border-stone-200/80 pb-7 dark:border-stone-800">
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                Suite Highlights
                            </span>
                            <h2 className="mt-2 font-serif text-2xl font-medium text-stone-900 sm:text-3xl dark:text-white">
                                In-Room Amenities
                            </h2>

                            {amenities.length > 0 ? (
                                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {amenities.map((amenity, index) => {
                                        const Icon = getAmenityIcon(amenity);
                                        return (
                                            <div
                                                key={`${amenity}-${index}`}
                                                className="flex items-center gap-3.5 rounded-xl border border-stone-200/70 bg-white/80 px-4 py-3 dark:border-stone-800/80 dark:bg-[#191714]"
                                            >
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B5893D]/12 text-[#B5893D] dark:bg-[#D4AD63]/15 dark:text-[#E6C580]">
                                                    <Icon className="h-4 w-4" />
                                                </div>
                                                <span className="text-sm text-stone-700 dark:text-stone-300">
                                                    {amenity}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <p className="mt-4 text-sm text-stone-500 dark:text-stone-400">
                                    Contact our concierge for full amenity
                                    details.
                                </p>
                            )}
                        </div>

                        {/* STAY POLICIES & INCLUDED PRIVILEGES */}
                        <div className="border-b border-stone-200/80 pb-7 dark:border-stone-800">
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                Stay Privileges
                            </span>
                            <h2 className="mt-2 font-serif text-2xl font-medium text-stone-900 sm:text-3xl dark:text-white">
                                Included &amp; House Policies
                            </h2>

                            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div className="rounded-xl border border-stone-200/80 bg-white p-4 dark:border-stone-800 dark:bg-[#191714]">
                                    <Clock className="h-4 w-4 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <div className="mt-2.5 text-xs font-semibold text-stone-900 dark:text-white">
                                        Check-in &amp; Out
                                    </div>
                                    <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                                        Check-in from 14:00 · Check-out until
                                        12:00 noon
                                    </p>
                                </div>

                                <div className="rounded-xl border border-stone-200/80 bg-white p-4 dark:border-stone-800 dark:bg-[#191714]">
                                    <Sparkles className="h-4 w-4 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <div className="mt-2.5 text-xs font-semibold text-stone-900 dark:text-white">
                                        Complimentary Access
                                    </div>
                                    <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                                        <Link
                                            href="/facilities/mekong-view-pool"
                                            className="underline decoration-[#B5893D]/40 underline-offset-2 hover:text-[#B5893D]"
                                        >
                                            Mekong Pool
                                        </Link>
                                        ,{' '}
                                        <Link
                                            href="/facilities/gym"
                                            className="underline decoration-[#B5893D]/40 underline-offset-2 hover:text-[#B5893D]"
                                        >
                                            24/7 Gym
                                        </Link>{' '}
                                        &amp;{' '}
                                        <Link
                                            href="/facilities/steam-and-sauna"
                                            className="underline decoration-[#B5893D]/40 underline-offset-2 hover:text-[#B5893D]"
                                        >
                                            Steam &amp; Sauna
                                        </Link>
                                    </p>
                                </div>

                                <div className="rounded-xl border border-stone-200/80 bg-white p-4 dark:border-stone-800 dark:bg-[#191714]">
                                    <ShieldCheck className="h-4 w-4 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <div className="mt-2.5 text-xs font-semibold text-stone-900 dark:text-white">
                                        Flexible Payments
                                    </div>
                                    <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                                        ABA KHQR, Visa, Mastercard &amp; Wing
                                        accepted
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* GUEST REVIEWS */}
                        <div>
                            <div className="flex items-end justify-between gap-4">
                                <div>
                                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                        Guest Reflections
                                    </span>
                                    <h2 className="mt-2 font-serif text-2xl font-medium text-stone-900 sm:text-3xl dark:text-white">
                                        Verified Stay Reviews
                                    </h2>
                                </div>
                                <div className="flex items-center gap-1.5 text-sm font-semibold text-stone-900 dark:text-white">
                                    <Star className="h-4 w-4 fill-[#C9A050] text-[#C9A050]" />
                                    <span>{rating.toFixed(1)}</span>
                                    <span className="text-xs font-normal text-stone-400">
                                        ({reviewsCount})
                                    </span>
                                </div>
                            </div>

                            {reviews.length > 0 ? (
                                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {reviews.map((review) => (
                                        <figure
                                            key={review.id}
                                            className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 dark:border-stone-800 dark:bg-[#191714]"
                                        >
                                            <div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex gap-0.5 text-[#C9A050]">
                                                        {Array.from({
                                                            length: review.rating,
                                                        }).map((_, idx) => (
                                                            <Star
                                                                key={idx}
                                                                className="h-3.5 w-3.5 fill-current"
                                                            />
                                                        ))}
                                                    </div>
                                                    <Quote className="h-4 w-4 text-stone-300 dark:text-stone-700" />
                                                </div>
                                                <blockquote className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                                                    &ldquo;{review.comment}
                                                    &rdquo;
                                                </blockquote>
                                            </div>
                                            <figcaption className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs dark:border-stone-800">
                                                <span className="font-semibold text-stone-900 dark:text-white">
                                                    {review.guest_name}
                                                </span>
                                                {review.created_at && (
                                                    <span className="text-stone-400">
                                                        {review.created_at}
                                                    </span>
                                                )}
                                            </figcaption>
                                        </figure>
                                    ))}
                                </div>
                            ) : (
                                <p className="mt-4 rounded-xl border border-dashed border-stone-300 p-6 text-sm text-stone-500 dark:border-stone-800 dark:text-stone-400">
                                    No published reviews for this suite yet — be
                                    the first guest to share your stay.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: STICKY RESERVATION CARD */}
                    <aside
                        style={{ top: `${navHeight + barHeight + 8}px` }}
                        className="lg:sticky"
                    >
                        <div className="max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xl dark:border-stone-800 dark:bg-[#191714]">
                            {/* RATE HEADER */}
                            <div className="flex items-baseline justify-between border-b border-stone-100 pb-3 dark:border-stone-800">
                                <div className="flex items-baseline gap-1.5">
                                    <span className="font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                                        ${nightlyRate.toFixed(0)}
                                    </span>
                                    <span className="text-xs text-stone-500 dark:text-stone-400">
                                        / night
                                    </span>
                                </div>
                                <div className="inline-flex items-center gap-1 text-xs font-medium text-stone-700 dark:text-stone-300">
                                    <Star className="h-3.5 w-3.5 fill-[#C9A050] text-[#C9A050]" />
                                    <span>{rating.toFixed(1)}</span>
                                </div>
                            </div>

                            {/* COMPACT DESTINATION & ROOM STRIP */}
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 rounded-lg border border-[#B5893D]/25 bg-[#B5893D]/6 px-2.5 py-2 text-[11px] dark:border-[#D4AD63]/25 dark:bg-[#D4AD63]/6">
                                <span className="inline-flex items-center gap-1 font-semibold text-stone-800 dark:text-stone-100">
                                    <MapPin className="h-3 w-3 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                    {room.destination}
                                    {room.size_sqm
                                        ? ` · ${room.size_sqm} m²`
                                        : ''}
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                    #{room.room_number}
                                </span>
                            </div>

                            {/* DATES */}
                            <div className="mt-3 grid grid-cols-2 gap-2.5">
                                <DatePickerInput
                                    label="Check-in"
                                    icon={<CalendarDays className="h-3 w-3" />}
                                    value={checkIn}
                                    minDate={todayStr}
                                    highlightStart={checkIn}
                                    highlightEnd={checkOut}
                                    nights={nights}
                                    onChange={handleCheckInChange}
                                />
                                <DatePickerInput
                                    label="Check-out"
                                    icon={<CalendarDays className="h-3 w-3" />}
                                    value={checkOut}
                                    minDate={addDaysToDateString(checkIn, 1)}
                                    highlightStart={checkIn}
                                    highlightEnd={checkOut}
                                    nights={nights}
                                    onChange={setCheckOut}
                                />
                            </div>

                            {/* GUESTS (COMPACT SIDE-BY-SIDE) */}
                            <div
                                className={`mt-3 grid gap-2 rounded-xl border border-stone-200/80 bg-[#FAF8F5] p-2.5 dark:border-stone-800 dark:bg-[#12100E] ${
                                    maxChildren > 0
                                        ? 'grid-cols-2'
                                        : 'grid-cols-1'
                                }`}
                            >
                                <div className="flex items-center justify-between gap-1.5">
                                    <div>
                                        <div className="text-[11px] font-semibold text-stone-800 dark:text-stone-200">
                                            Adults
                                        </div>
                                        <div className="text-[9.5px] text-stone-400">
                                            Max {maxAdults}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setAdults((a) =>
                                                    Math.max(1, a - 1),
                                                )
                                            }
                                            disabled={adults <= 1}
                                            aria-label="Decrease adults"
                                            className="flex h-6 w-6 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition hover:border-[#B5893D] disabled:opacity-35 dark:border-stone-700 dark:text-stone-300"
                                        >
                                            <Minus className="h-3 w-3" />
                                        </button>
                                        <span className="w-4 text-center font-mono text-xs font-semibold text-stone-900 dark:text-white">
                                            {adults}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setAdults((a) =>
                                                    Math.min(maxAdults, a + 1),
                                                )
                                            }
                                            disabled={adults >= maxAdults}
                                            aria-label="Increase adults"
                                            className="flex h-6 w-6 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition hover:border-[#B5893D] disabled:opacity-35 dark:border-stone-700 dark:text-stone-300"
                                        >
                                            <Plus className="h-3 w-3" />
                                        </button>
                                    </div>
                                </div>

                                {maxChildren > 0 && (
                                    <div className="flex items-center justify-between gap-1.5 border-l border-stone-200/70 pl-2.5 dark:border-stone-800">
                                        <div>
                                            <div className="text-[11px] font-semibold text-stone-800 dark:text-stone-200">
                                                Children
                                            </div>
                                            <div className="text-[9.5px] text-stone-400">
                                                Max {maxChildren}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setChildren((c) =>
                                                        Math.max(0, c - 1),
                                                    )
                                                }
                                                disabled={children <= 0}
                                                aria-label="Decrease children"
                                                className="flex h-6 w-6 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition hover:border-[#B5893D] disabled:opacity-35 dark:border-stone-700 dark:text-stone-300"
                                            >
                                                <Minus className="h-3 w-3" />
                                            </button>
                                            <span className="w-4 text-center font-mono text-xs font-semibold text-stone-900 dark:text-white">
                                                {children}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setChildren((c) =>
                                                        Math.min(
                                                            maxChildren,
                                                            c + 1,
                                                        ),
                                                    )
                                                }
                                                disabled={
                                                    children >= maxChildren
                                                }
                                                aria-label="Increase children"
                                                className="flex h-6 w-6 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition hover:border-[#B5893D] disabled:opacity-35 dark:border-stone-700 dark:text-stone-300"
                                            >
                                                <Plus className="h-3 w-3" />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* PRICE BREAKDOWN */}
                            <div className="mt-3 space-y-1.5 border-t border-stone-100 pt-3 text-xs dark:border-stone-800">
                                <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                    <span>
                                        ${nightlyRate.toFixed(0)} &times;{' '}
                                        {nights}{' '}
                                        {nights === 1 ? 'night' : 'nights'}
                                    </span>
                                    <span className="font-mono">
                                        ${totalPrice.toFixed(0)}
                                    </span>
                                </div>
                                <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                    <span>Pool, Gym &amp; Thermal</span>
                                    <span className="text-emerald-600 dark:text-emerald-400">
                                        Included
                                    </span>
                                </div>
                                <div className="flex justify-between border-t border-stone-100 pt-2 text-sm font-semibold text-stone-900 dark:border-stone-800 dark:text-white">
                                    <span>Estimated Total</span>
                                    <span className="font-mono text-base text-[#916B29] dark:text-[#E6C580]">
                                        ${totalPrice.toFixed(0)}
                                    </span>
                                </div>
                            </div>

                            {hasDateConflict && (
                                <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-300">
                                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                    <span>
                                        Selected dates overlap an existing
                                        reservation. Please adjust your dates.
                                    </span>
                                </div>
                            )}

                            {/* BOOK NOW CTA */}
                            <button
                                type="button"
                                disabled={hasDateConflict}
                                onClick={openBookingModal}
                                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-[#B5893D] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#916B29] hover:shadow-lg hover:shadow-[#B5893D]/20 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                            >
                                <span>Reserve This Stay</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    window.dispatchEvent(
                                        new CustomEvent('open-ai-concierge'),
                                    )
                                }
                                className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full border border-stone-200 px-5 py-2 text-[11px] font-semibold tracking-wider text-stone-700 uppercase transition hover:border-[#B5893D] hover:text-[#B5893D] dark:border-stone-700 dark:text-stone-300 dark:hover:border-[#D4AD63] dark:hover:text-[#E6C580]"
                            >
                                <Sparkles className="h-3 w-3 text-[#B5893D] dark:text-[#D4AD63]" />
                                <span>Ask AI Concierge</span>
                            </button>
                        </div>
                    </aside>
                </div>

                {/* RELATED SUITES */}
                {relatedRooms.length > 0 && (
                    <div className="mt-12 border-t border-stone-200/80 pt-10 dark:border-stone-800">
                        <div className="flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                    Continue Exploring
                                </span>
                                <h2 className="mt-2 font-serif text-3xl font-medium text-stone-900 dark:text-white">
                                    More Stays in {room.destination}
                                </h2>
                            </div>
                            <Link
                                href={`/suites?destination=${encodeURIComponent(room.destination)}`}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B5893D] uppercase hover:text-[#916B29] dark:text-[#D4AD63] dark:hover:text-[#E6C580]"
                            >
                                View All
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>

                        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                            {relatedRooms.map((related) => (
                                <RoomPreviewCard
                                    key={related.id}
                                    room={related}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* LIGHTBOX MODAL */}
            {lightboxOpen &&
                primaryImage &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        onClick={() => setLightboxOpen(false)}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
                    >
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setLightboxOpen(false);
                            }}
                            aria-label="Close gallery"
                            className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        {gallery.length > 1 && (
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    changeImage('prev');
                                }}
                                aria-label="Previous image"
                                className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:left-6"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </button>
                        )}

                        <img
                            src={primaryImage}
                            alt={room.room_name}
                            onClick={(e) => e.stopPropagation()}
                            className="max-h-[90vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
                        />

                        {gallery.length > 1 && (
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    changeImage('next');
                                }}
                                aria-label="Next image"
                                className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:right-6"
                            >
                                <ChevronRight className="h-6 w-6" />
                            </button>
                        )}

                        {gallery.length > 1 && (
                            <div className="absolute bottom-5 rounded-full bg-black/70 px-4 py-1.5 font-mono text-xs text-white">
                                {activeImage + 1} / {gallery.length}
                            </div>
                        )}
                    </div>,
                    document.body,
                )}

            {/* RESERVATION & PAYMENT MODAL */}
            {bookingModalOpen &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        onClick={() =>
                            !submitting && setBookingModalOpen(false)
                        }
                        className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="relative my-auto w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl dark:border-stone-800 dark:bg-[#191714]"
                        >
                            <button
                                type="button"
                                disabled={submitting}
                                onClick={() => setBookingModalOpen(false)}
                                aria-label="Close booking modal"
                                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800"
                            >
                                <X className="h-4 w-4" />
                            </button>

                            {/* Step Indicator */}
                            <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                <span>
                                    Step {bookingStep} of 2 ·{' '}
                                    {bookingStep === 1
                                        ? 'Confirm Stay & Guest Info'
                                        : 'Payment & Receipt'}
                                </span>
                            </div>

                            <h3 className="mt-1.5 font-serif text-2xl font-medium text-stone-900 dark:text-white">
                                {room.room_name}
                            </h3>
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                                <MapPin className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                                <span>
                                    Destination: GrandStay {room.destination},
                                    Cambodia · Room #{room.room_number}
                                </span>
                            </p>

                            {/* Stay & Perks Summary */}
                            <div className="mt-4 space-y-2 rounded-xl bg-[#FAF8F5] p-3.5 text-xs dark:bg-[#12100E]">
                                <div className="flex justify-between">
                                    <span className="text-stone-500">
                                        Dates
                                    </span>
                                    <span className="font-mono font-medium text-stone-900 dark:text-white">
                                        {checkIn} → {checkOut} ({nights}{' '}
                                        {nights === 1 ? 'night' : 'nights'})
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-stone-500">
                                        Guests
                                    </span>
                                    <span className="font-medium text-stone-900 dark:text-white">
                                        {adults} Adult{adults !== 1 ? 's' : ''}
                                        {children > 0
                                            ? `, ${children} Child`
                                            : ''}
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-stone-500">
                                        Included Perks
                                    </span>
                                    <span className="text-right font-medium text-emerald-700 dark:text-emerald-400">
                                        Pool, Gym &amp; Thermal
                                        {amenities.length > 0
                                            ? ` + ${amenities.slice(0, 2).join(', ')}`
                                            : ''}
                                    </span>
                                </div>
                                <div className="flex justify-between border-t border-stone-200 pt-2 text-sm font-semibold dark:border-stone-800">
                                    <span className="text-stone-900 dark:text-white">
                                        Total Amount
                                    </span>
                                    <span className="font-mono text-[#916B29] dark:text-[#E6C580]">
                                        ${totalPrice.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            {Object.keys(bookingErrors).length > 0 && (
                                <div className="mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
                                    {Object.values(bookingErrors)[0]}
                                </div>
                            )}

                            <form
                                onSubmit={handleBookingSubmit}
                                className="mt-4"
                            >
                                {bookingStep === 1 ? (
                                    <div className="space-y-3">
                                        <div>
                                            <label className="mb-1 block text-[11px] font-semibold text-stone-700 dark:text-stone-300">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={guestName}
                                                onChange={(e) =>
                                                    setGuestName(e.target.value)
                                                }
                                                placeholder="Your full name"
                                                className="h-9 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs text-stone-900 outline-none focus:border-[#B5893D] dark:border-stone-700 dark:bg-[#12100E] dark:text-white"
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                            <div>
                                                <label className="mb-1 block text-[11px] font-semibold text-stone-700 dark:text-stone-300">
                                                    Email Address *
                                                </label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={guestEmail}
                                                    onChange={(e) =>
                                                        setGuestEmail(
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="you@example.com"
                                                    className="h-9 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs text-stone-900 outline-none focus:border-[#B5893D] dark:border-stone-700 dark:bg-[#12100E] dark:text-white"
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-[11px] font-semibold text-stone-700 dark:text-stone-300">
                                                    Phone (optional)
                                                </label>
                                                <input
                                                    type="tel"
                                                    value={guestPhone}
                                                    onChange={(e) =>
                                                        setGuestPhone(
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="+855 ..."
                                                    className="h-9 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs text-stone-900 outline-none focus:border-[#B5893D] dark:border-stone-700 dark:bg-[#12100E] dark:text-white"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="mb-1 block text-[11px] font-semibold text-stone-700 dark:text-stone-300">
                                                Special Requests (optional)
                                            </label>
                                            <textarea
                                                rows={2}
                                                value={specialRequests}
                                                onChange={(e) =>
                                                    setSpecialRequests(
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Late check-in, airport pickup, extra pillows..."
                                                className="w-full rounded-lg border border-stone-200 bg-white p-2.5 text-xs text-stone-900 outline-none focus:border-[#B5893D] dark:border-stone-700 dark:bg-[#12100E] dark:text-white"
                                            />
                                        </div>

                                        <button
                                            type="button"
                                            disabled={
                                                !guestName.trim() ||
                                                !guestEmail.trim()
                                            }
                                            onClick={() => setBookingStep(2)}
                                            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#B5893D] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#916B29] disabled:opacity-50 dark:bg-[#D4AD63] dark:text-stone-950"
                                        >
                                            <span>Continue to Payment</span>
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        <div className="text-[11px] font-semibold text-stone-700 dark:text-stone-300">
                                            Select Payment Method
                                        </div>

                                        <div className="grid grid-cols-2 gap-2.5">
                                            {[
                                                {
                                                    id: 'ABA KHQR',
                                                    label: 'ABA KHQR',
                                                    sub: 'Instant QR pay',
                                                    icon: QrCode,
                                                },
                                                {
                                                    id: 'Credit Card',
                                                    label: 'Credit Card',
                                                    sub: 'Visa / Mastercard',
                                                    icon: CreditCard,
                                                },
                                                {
                                                    id: 'Wing',
                                                    label: 'Wing Pay',
                                                    sub: 'Mobile wallet',
                                                    icon: Smartphone,
                                                },
                                                {
                                                    id: 'Cash',
                                                    label: 'Pay at Hotel',
                                                    sub: 'Settle at check-in',
                                                    icon: Wallet,
                                                },
                                            ].map((m) => {
                                                const Icon = m.icon;
                                                const active =
                                                    paymentMethod === m.id;
                                                return (
                                                    <button
                                                        key={m.id}
                                                        type="button"
                                                        onClick={() =>
                                                            setPaymentMethod(
                                                                m.id,
                                                            )
                                                        }
                                                        className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                                                            active
                                                                ? 'border-[#B5893D] bg-[#B5893D]/10 dark:border-[#D4AD63] dark:bg-[#D4AD63]/15'
                                                                : 'border-stone-200 hover:border-stone-300 dark:border-stone-800 dark:hover:border-stone-700'
                                                        }`}
                                                    >
                                                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                                        <div>
                                                            <div className="text-xs font-semibold text-stone-900 dark:text-white">
                                                                {m.label}
                                                            </div>
                                                            <div className="text-[10px] text-stone-500">
                                                                {m.sub}
                                                            </div>
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <div className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-3 text-[11px] text-stone-600 dark:border-stone-800 dark:bg-[#12100E] dark:text-stone-400">
                                            {paymentMethod === 'Cash'
                                                ? 'Your room will be reserved immediately. Pay in full at the front desk upon arrival and receive your receipt.'
                                                : `Your ${paymentMethod} payment of $${totalPrice.toFixed(2)} will be confirmed immediately and an official payment receipt will be generated.`}
                                        </div>

                                        <div className="flex gap-2.5 pt-1">
                                            <button
                                                type="button"
                                                disabled={submitting}
                                                onClick={() =>
                                                    setBookingStep(1)
                                                }
                                                className="rounded-full border border-stone-200 px-4 py-3 text-xs font-semibold text-stone-700 transition hover:border-stone-400 dark:border-stone-700 dark:text-stone-300"
                                            >
                                                Back
                                            </button>
                                            <button
                                                type="submit"
                                                disabled={submitting}
                                                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B5893D] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#916B29] disabled:opacity-50 dark:bg-[#D4AD63] dark:text-stone-950"
                                            >
                                                <span>
                                                    {submitting
                                                        ? 'Processing...'
                                                        : paymentMethod ===
                                                            'Cash'
                                                          ? 'Confirm & Get Receipt'
                                                          : `Pay $${totalPrice.toFixed(2)} & Get Receipt`}
                                                </span>
                                                <ArrowRight className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>,
                    document.body,
                )}
        </section>
    );
}

export default ViewDetailSuite;
