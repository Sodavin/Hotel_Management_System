import { Link } from '@inertiajs/react';
import {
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
    Dumbbell,
    Expand,
    Heart,
    House,
    MapPin,
    Minus,
    Plus,
    Quote,
    Refrigerator,
    Share2,
    ShieldCheck,
    Sparkles,
    Star,
    Tv,
    Users,
    Utensils,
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

export function ViewDetailSuite({ room, reviews = [], relatedRooms = [] }) {
    const [activeImage, setActiveImage] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const [saved, setSaved] = useState(false);
    const [bookingModalOpen, setBookingModalOpen] = useState(false);
    const [navHeight, setNavHeight] = useState(72);
    const [barHeight, setBarHeight] = useState(0);
    const barRef = useRef(null);

    const todayStr = formatLocalDate(new Date());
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
                        style={{ top: `${navHeight + barHeight + 2}px` }}
                        className="lg:sticky"
                    >
                        <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xl dark:border-stone-800 dark:bg-[#191714]">
                            {/* RATE HEADER */}
                            <div className="flex items-baseline justify-between border-b border-stone-100 pb-5 dark:border-stone-800">
                                <div className="flex items-baseline gap-1.5">
                                    <span className="font-serif text-4xl font-semibold text-stone-900 dark:text-white">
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

                            {/* DATES */}
                            <div className="mt-5 grid grid-cols-2 gap-3">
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

                            {/* GUESTS */}
                            <div className="mt-4 space-y-2.5 rounded-xl border border-stone-200/80 bg-[#FAF8F5] p-3.5 dark:border-stone-800 dark:bg-[#12100E]">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                                            Adults
                                        </div>
                                        <div className="text-[10px] text-stone-400">
                                            Max {maxAdults}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setAdults((a) =>
                                                    Math.max(1, a - 1),
                                                )
                                            }
                                            disabled={adults <= 1}
                                            aria-label="Decrease adults"
                                            className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition hover:border-[#B5893D] disabled:opacity-35 dark:border-stone-700 dark:text-stone-300"
                                        >
                                            <Minus className="h-3 w-3" />
                                        </button>
                                        <span className="w-5 text-center font-mono text-xs font-semibold text-stone-900 dark:text-white">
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
                                            className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition hover:border-[#B5893D] disabled:opacity-35 dark:border-stone-700 dark:text-stone-300"
                                        >
                                            <Plus className="h-3 w-3" />
                                        </button>
                                    </div>
                                </div>

                                {maxChildren > 0 && (
                                    <div className="flex items-center justify-between border-t border-stone-200/70 pt-2.5 dark:border-stone-800">
                                        <div>
                                            <div className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                                                Children
                                            </div>
                                            <div className="text-[10px] text-stone-400">
                                                Max {maxChildren}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setChildren((c) =>
                                                        Math.max(0, c - 1),
                                                    )
                                                }
                                                disabled={children <= 0}
                                                aria-label="Decrease children"
                                                className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition hover:border-[#B5893D] disabled:opacity-35 dark:border-stone-700 dark:text-stone-300"
                                            >
                                                <Minus className="h-3 w-3" />
                                            </button>
                                            <span className="w-5 text-center font-mono text-xs font-semibold text-stone-900 dark:text-white">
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
                                                className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition hover:border-[#B5893D] disabled:opacity-35 dark:border-stone-700 dark:text-stone-300"
                                            >
                                                <Plus className="h-3 w-3" />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* PRICE BREAKDOWN */}
                            <div className="mt-5 space-y-2 border-t border-stone-100 pt-4 text-xs dark:border-stone-800">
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
                                    <span>Pool, Gym &amp; Thermal Access</span>
                                    <span className="text-emerald-600 dark:text-emerald-400">
                                        Included
                                    </span>
                                </div>
                                <div className="flex justify-between border-t border-stone-100 pt-2.5 text-sm font-semibold text-stone-900 dark:border-stone-800 dark:text-white">
                                    <span>Estimated Total</span>
                                    <span className="font-mono text-base text-[#916B29] dark:text-[#E6C580]">
                                        ${totalPrice.toFixed(0)}
                                    </span>
                                </div>
                            </div>

                            {/* BOOK NOW CTA */}
                            <button
                                type="button"
                                onClick={() => setBookingModalOpen(true)}
                                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#B5893D] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#916B29] hover:shadow-lg hover:shadow-[#B5893D]/20 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                            >
                                <span>Reserve This Stay</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </button>

                            <Link
                                href="/concierge"
                                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-stone-200 px-6 py-3 text-xs font-semibold tracking-wider text-stone-700 uppercase transition hover:border-[#B5893D] hover:text-[#B5893D] dark:border-stone-700 dark:text-stone-300 dark:hover:border-[#D4AD63] dark:hover:text-[#E6C580]"
                            >
                                <Sparkles className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                                <span>Ask AI Concierge</span>
                            </Link>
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

            {/* RESERVATION SUMMARY MODAL */}
            {bookingModalOpen &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        onClick={() => setBookingModalOpen(false)}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl dark:border-stone-800 dark:bg-[#191714]"
                        >
                            <button
                                type="button"
                                onClick={() => setBookingModalOpen(false)}
                                aria-label="Close reservation summary"
                                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800"
                            >
                                <X className="h-4 w-4" />
                            </button>

                            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                Stay Summary
                            </span>
                            <h3 className="mt-1.5 font-serif text-2xl font-medium text-stone-900 dark:text-white">
                                {room.room_name}
                            </h3>
                            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                {room.destination}, Cambodia · Room{' '}
                                {room.room_number}
                            </p>

                            <div className="mt-5 space-y-2.5 rounded-xl bg-[#FAF8F5] p-4 text-xs dark:bg-[#12100E]">
                                <div className="flex justify-between">
                                    <span className="text-stone-500">
                                        Check-in
                                    </span>
                                    <span className="font-mono font-medium text-stone-900 dark:text-white">
                                        {checkIn}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-stone-500">
                                        Check-out
                                    </span>
                                    <span className="font-mono font-medium text-stone-900 dark:text-white">
                                        {checkOut}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-stone-500">
                                        Guests
                                    </span>
                                    <span className="font-medium text-stone-900 dark:text-white">
                                        {adults} Adults
                                        {children > 0
                                            ? `, ${children} Children`
                                            : ''}
                                    </span>
                                </div>
                                <div className="flex justify-between border-t border-stone-200 pt-2.5 text-sm font-semibold dark:border-stone-800">
                                    <span className="text-stone-900 dark:text-white">
                                        Total ({nights}{' '}
                                        {nights === 1 ? 'night' : 'nights'})
                                    </span>
                                    <span className="font-mono text-[#916B29] dark:text-[#E6C580]">
                                        ${totalPrice.toFixed(0)}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6 flex flex-col gap-2.5">
                                <Link
                                    href="/concierge"
                                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B5893D] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#916B29]"
                                >
                                    <Sparkles className="h-3.5 w-3.5" />
                                    Complete With AI Concierge
                                </Link>
                                <Link
                                    href="/contact"
                                    className="flex w-full items-center justify-center rounded-full border border-stone-200 px-5 py-3 text-xs font-semibold tracking-wider text-stone-700 uppercase transition hover:border-[#B5893D] dark:border-stone-700 dark:text-stone-300"
                                >
                                    Contact Reservations Desk
                                </Link>
                            </div>
                        </div>
                    </div>,
                    document.body,
                )}
        </section>
    );
}

export default ViewDetailSuite;
