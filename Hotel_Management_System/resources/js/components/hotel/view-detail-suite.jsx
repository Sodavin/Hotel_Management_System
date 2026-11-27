import { Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowLeft,
    Bath,
    BedDouble,
    ChevronLeft,
    ChevronRight,
    Coffee,
    Dumbbell,
    MapPin,
    Refrigerator,
    ShieldCheck,
    Sparkles,
    Star,
    Tv,
    Utensils,
    Users,
    WashingMachine,
    Wind,
    Wifi,
    House,
} from 'lucide-react';

export function ViewDetailSuite({ room }) {
    const [activeImage, setActiveImage] = useState(0);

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
        room.room_type?.toLowerCase() === 'suite'
            ? 'Suite'
            : `${room.room_type || 'Standard'} Room`;

    // Amenity icons
    const getAmenityIcon = (amenity) => {
        const name = amenity.toLowerCase();

        if (name.includes('wifi') || name.includes('wi-fi')) return Wifi;
        if (name.includes('tv') || name.includes('television')) return Tv;

        if (
            name.includes('air conditioning') ||
            name.includes('air-condition') ||
            name.includes('aircon')
        )
            return Wind;

        if (name.includes('coffee') || name.includes('tea')) return Coffee;

        if (name.includes('bath') || name.includes('shower')) return Bath;

        if (
            name.includes('fridge') ||
            name.includes('refrigerator') ||
            name.includes('mini bar') ||
            name.includes('minibar')
        )
            return Refrigerator;

        if (name.includes('laundry') || name.includes('washing')) {
            return WashingMachine;
        }

        if (name.includes('gym') || name.includes('fitness')) return Dumbbell;

        if (
            name.includes('restaurant') ||
            name.includes('dining') ||
            name.includes('food')
        )
            return Utensils;

        if (name.includes('bed')) return BedDouble;

        if (name.includes('safe') || name.includes('security')) {
            return ShieldCheck;
        }

        return Sparkles;
    };

    const changeImage = (direction) => {
        if (!gallery.length) return;

        setActiveImage((current) =>
            direction === 'next'
                ? (current + 1) % gallery.length
                : (current - 1 + gallery.length) % gallery.length,
        );
    };

    return (
        <section className="min-h-screen bg-[#FAF8F5] px-4 pt-24 pb-24 text-stone-700 sm:px-6 lg:px-10 dark:bg-[#11100E] dark:text-stone-300">
            <div className="mx-auto max-w-[1450px]">
                {/* BACK NAVIGATION */}
                <div className="mb-6">
                    <Link
                        href="/suites"
                        className="inline-flex items-center gap-2 text-xs tracking-wide text-stone-500 transition hover:text-[#916B29] dark:text-stone-400 dark:hover:text-[#D4AD63]"
                    >
                        <ArrowLeft size={15} />
                        All rooms & suites
                    </Link>
                </div>

                {/* PAGE TITLE */}
                <header className="mb-12 text-center sm:mb-14">
                    <span className="text-[10px] font-medium tracking-[0.3em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                        GrandStay Hotels & Resorts
                    </span>

                    <h1 className="mt-3 font-serif text-4xl font-light tracking-[0.12em] text-[#B5893D] uppercase sm:text-5xl lg:text-6xl dark:text-[#D4AD63]">
                        {roomType}
                    </h1>

                    <p className="mt-4 text-xs font-medium tracking-[0.25em] text-stone-500 uppercase dark:text-stone-400">
                        {room.room_name}
                    </p>

                    <div className="mx-auto mt-6 h-px w-16 bg-[#B5893D]/70 dark:bg-[#D4AD63]/70" />
                </header>

                {/* MAIN TWO COLUMN LAYOUT */}
                <div className="grid gap-12 lg:grid-cols-[1.2fr_0.9fr] lg:gap-16 xl:gap-20">
                    {/* ==================================
                        LEFT COLUMN - GALLERY & HIGHLIGHTS
                    ================================== */}
                    <div className="min-w-0">
                        {/* IMAGE GALLERY */}
                        <div className="relative aspect-[1.5] overflow-hidden bg-stone-200 dark:bg-stone-800">
                            {primaryImage ? (
                                <img
                                    src={primaryImage}
                                    alt={room.room_name}
                                    loading="eager"
                                    className="h-full w-full object-cover transition duration-700"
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

                            {/* IMAGE NAVIGATION */}
                            {gallery.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => changeImage('prev')}
                                        aria-label="Previous image"
                                        className="absolute top-1/2 left-5 -translate-y-1/2 text-white drop-shadow-lg transition hover:scale-110"
                                    >
                                        <ChevronLeft
                                            size={48}
                                            strokeWidth={1}
                                        />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => changeImage('next')}
                                        aria-label="Next image"
                                        className="absolute top-1/2 right-5 -translate-y-1/2 text-white drop-shadow-lg transition hover:scale-110"
                                    >
                                        <ChevronRight
                                            size={48}
                                            strokeWidth={1}
                                        />
                                    </button>

                                    {/* IMAGE DOTS */}
                                    <div className="absolute right-0 bottom-4 left-0 flex items-center justify-center gap-3">
                                        {gallery.map((image, index) => (
                                            <button
                                                key={`${image}-${index}`}
                                                type="button"
                                                onClick={() =>
                                                    setActiveImage(index)
                                                }
                                                aria-label={`Show image ${index + 1}`}
                                                aria-current={
                                                    activeImage === index
                                                }
                                                className={`h-2.5 w-2.5 rounded-full border border-white transition-all duration-300 ${
                                                    activeImage === index
                                                        ? 'scale-110 bg-white'
                                                        : 'bg-white/20 hover:bg-white/80'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>

                        {/* HIGHLIGHTS */}
                        <section className="mt-10 sm:mt-12">
                            <h2 className="inline-block border-b border-[#B5893D] px-1 pb-4 text-xs font-bold tracking-[0.28em] text-stone-800 uppercase dark:border-[#D4AD63] dark:text-stone-100">
                                Highlights
                            </h2>

                            {amenities.length > 0 ? (
                                <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                                    {amenities.map((amenity, index) => {
                                        const Icon = getAmenityIcon(amenity);

                                        return (
                                            <div
                                                key={`${amenity}-${index}`}
                                                className="group flex items-center gap-4"
                                            >
                                                <Icon
                                                    size={21}
                                                    strokeWidth={1.5}
                                                    className="shrink-0 text-[#916B29] transition group-hover:text-[#B5893D] dark:text-[#D4AD63] dark:group-hover:text-[#E6C580]"
                                                />

                                                <span className="text-sm leading-6 text-stone-600 dark:text-stone-400">
                                                    {amenity}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <p className="mt-6 text-sm text-stone-500 dark:text-stone-400">
                                    Contact us for details about this room's
                                    amenities.
                                </p>
                            )}
                        </section>
                    </div>

                    {/* ==================================
                        RIGHT COLUMN - DESCRIPTION & DETAILS
                    ================================== */}
                    <div className="flex min-w-0 flex-col">
                        {/* BOOK NOW BUTTON */}
                        <div className="flex justify-start lg:justify-end">
                            <button
                                type="button"
                                className="min-w-[170px] bg-[#B5893D] px-8 py-4 text-[11px] font-bold tracking-[0.25em] text-white uppercase transition duration-300 hover:bg-[#916B29] hover:shadow-lg hover:shadow-[#B5893D]/20 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                            >
                                Book Now
                            </button>
                        </div>

                        {/* DESCRIPTION */}
                        <div className="mt-8 lg:mt-10">
                            <p className="text-[15px] leading-[1.9] font-light tracking-wide text-stone-600 sm:text-[17px] dark:text-stone-400">
                                {room.description ||
                                    `Discover ${room.room_name}, a welcoming retreat in ${room.destination}, Cambodia. Thoughtfully designed for comfort and relaxation, this beautiful accommodation offers everything you need for a memorable stay.`}
                            </p>
                        </div>

                        {/* ROOM DETAILS */}
                        <section className="mt-12 sm:mt-14">
                            <h2 className="inline-block border-b border-[#B5893D] px-1 pb-4 text-xs font-bold tracking-[0.28em] text-stone-800 uppercase dark:border-[#D4AD63] dark:text-stone-100">
                                Room Details
                            </h2>

                            <ul className="mt-6 space-y-4">
                                <li className="flex items-center gap-4 text-[15px] font-light tracking-wide text-stone-600 dark:text-stone-400">
                                    <House
                                        size={21}
                                        strokeWidth={1.3}
                                        className="shrink-0 text-[#916B29] dark:text-[#D4AD63]"
                                    />

                                    <span>
                                        {room.destination || 'Cambodia'}
                                    </span>
                                </li>

                                <li className="flex items-center gap-4 text-[15px] font-light tracking-wide text-stone-600 dark:text-stone-400">
                                    <Users
                                        size={21}
                                        strokeWidth={1.3}
                                        className="shrink-0 text-[#916B29] dark:text-[#D4AD63]"
                                    />

                                    <span>
                                        Maximum {room.max_adults} adults
                                        {Number(room.max_children) > 0
                                            ? `, ${room.max_children} children`
                                            : ''}
                                    </span>
                                </li>

                                <li className="flex items-center gap-4 text-[15px] font-light tracking-wide text-stone-600 dark:text-stone-400">
                                    <BedDouble
                                        size={21}
                                        strokeWidth={1.3}
                                        className="shrink-0 text-[#916B29] dark:text-[#D4AD63]"
                                    />

                                    <span>Room {room.room_number}</span>
                                </li>

                                <li className="flex items-center gap-4 text-[15px] font-light tracking-wide text-stone-600 dark:text-stone-400">
                                    <Star
                                        size={21}
                                        strokeWidth={1.3}
                                        className="shrink-0 text-[#916B29] dark:text-[#D4AD63]"
                                    />

                                    <span>
                                        {rating.toFixed(1)} / 5.0
                                        {reviewsCount > 0
                                            ? ` · ${reviewsCount} reviews`
                                            : ''}
                                    </span>
                                </li>
                            </ul>
                        </section>

                        {/* PRICE */}
                        <section className="mt-12 border-t border-stone-200 pt-7 dark:border-stone-800">
                            <span className="text-[10px] font-semibold tracking-[0.25em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                Your stay at GrandStay
                            </span>

                            <div className="mt-3 flex items-baseline gap-2">
                                <span className="font-serif text-4xl font-light text-[#916B29] dark:text-[#D4AD63]">
                                    $
                                    {Number(room.price_per_night || 0).toFixed(
                                        0,
                                    )}
                                </span>

                                <span className="text-sm font-light text-stone-500 dark:text-stone-400">
                                    / night
                                </span>
                            </div>

                            <p className="mt-3 text-xs leading-6 text-stone-500 dark:text-stone-400">
                                Enjoy a relaxing stay with comfort and
                                hospitality at every moment.
                            </p>
                        </section>

                        {/* LOCATION */}
                        <div className="mt-8 flex items-center gap-3 border-t border-stone-200 pt-6 dark:border-stone-800">
                            <MapPin
                                size={18}
                                className="text-[#916B29] dark:text-[#D4AD63]"
                                strokeWidth={1.5}
                            />

                            <span className="text-xs tracking-wide text-stone-500 dark:text-stone-400">
                                {room.destination}, Cambodia
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ViewDetailSuite;
