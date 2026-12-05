import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Award,
    CheckCircle2,
    Compass,
    Landmark,
    Leaf,
    MapPin,
    Sparkles,
    Star,
} from 'lucide-react';
import { useState } from 'react';
import { ScrollRevealSection } from '@/components/hotel/scroll-reveal-section';
import { DestinationCardSkeleton } from '@/components/hotel/skeletons';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';

const HERO_IMAGE =
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80';

const HERITAGE_IMAGE =
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80';

const PILLARS = [
    {
        number: '01',
        icon: Landmark,
        title: 'Authentic Khmer Heritage',
        description:
            'Every property is designed in collaboration with Cambodian artisans, blending Angkorian architectural grace with contemporary serenity.',
    },
    {
        number: '02',
        icon: Sparkles,
        title: 'Bespoke Sanctuary Service',
        description:
            'From private sunrise temple transfers in Siem Reap to sunset river cruises in Phnom Penh, our 24/7 concierge tailors every detail.',
    },
    {
        number: '03',
        icon: Leaf,
        title: 'Sustainable Luxury',
        description:
            'We source organic ingredients from local farms across Kampot, Battambang, and Kandal while preserving Cambodia’s natural landscapes.',
    },
];

const HERITAGE_HIGHLIGHTS = [
    'Hand-carved teak woodwork, sandstone reliefs, and locally woven silk interiors',
    'Farm-to-table Khmer tasting menus featuring Kampot pepper and Mekong river harvests',
    'Seamless 24/7 Gemini AI Concierge paired with dedicated on-property hospitality hosts',
    'Curated cultural excursions from Angkor sunrise tours to private island charters',
];

const DESTINATION_META = {
    'Phnom Penh': {
        property: 'GrandStay Riverside Palace',
        tagline:
            'Overlooking the confluence of the Mekong and Tonle Sap rivers near the Royal Palace.',
        fallbackImage:
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    },
    'Siem Reap': {
        property: 'GrandStay Angkor Pavilions',
        tagline:
            'Tranquil courtyard suites and private pool villas tucked minutes from the ancient temples of Angkor.',
        fallbackImage:
            'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    },
    Sihanoukville: {
        property: 'GrandStay Ream Beachfront',
        tagline:
            'Coastal sanctuaries with direct Gulf of Thailand beach access and serene oceanfront terraces.',
        fallbackImage:
            'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
    },
    Kampot: {
        property: 'GrandStay Pepper Trail Sanctuary',
        tagline:
            'Riverside retreats framed by lush pepper hills and misty Bokor Mountain panoramas.',
        fallbackImage:
            'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    },
    Battambang: {
        property: 'GrandStay Colonial Residence',
        tagline:
            'Restored French-Indochine landmark suites in the heart of Cambodia’s cultural arts capital.',
        fallbackImage:
            'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    },
    Kep: {
        property: 'GrandStay Shoreline Villas',
        tagline:
            'Secluded oceanfront residences overlooking Rabbit Island and the tranquil Kep coastline.',
        fallbackImage:
            'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
    },
};

const FALLBACK_DESTINATIONS = Object.entries(DESTINATION_META).map(
    ([name, meta]) => ({
        name,
        rooms_count: null,
        starting_price: null,
        image_path: meta.fallbackImage,
    }),
);

export default function AboutPage({
    destinations = [],
    stats = { totalRooms: 0, totalDestinations: 0, avgRating: 5.0 },
}) {
    const [heroLoaded, setHeroLoaded] = useState(false);
    const [destLoaded, setDestLoaded] = useState({});

    const displayedDestinations =
        destinations.length > 0 ? destinations : FALLBACK_DESTINATIONS;

    const destinationCount =
        stats.totalDestinations > 0
            ? String(stats.totalDestinations).padStart(2, '0')
            : String(displayedDestinations.length).padStart(2, '0');

    const roomsCountDisplay =
        stats.totalRooms > 0 ? String(stats.totalRooms) : '48+';

    const avgRatingDisplay = Number(stats.avgRating ?? 5.0).toFixed(1);

    const handleDestLoaded = (name) =>
        setDestLoaded((prev) => ({ ...prev, [name]: true }));

    return (
        <HotelLayout transparentNavbar>
            <Head title="About Us" />

            {/* 1. HERO SECTION */}
            <section className="relative flex min-h-[58vh] items-end overflow-x-clip pt-32 pb-16 sm:pb-20">
                {!heroLoaded && (
                    <div
                        aria-hidden="true"
                        className="animate-shimmer absolute inset-0 rounded-none"
                    />
                )}
                <img
                    src={HERO_IMAGE}
                    alt="GrandStay luxury sanctuary architecture and poolside courtyard"
                    onLoad={() => setHeroLoaded(true)}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                        heroLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-[#11100E]/92" />

                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="animate-fade-in-up stagger-1 inline-flex items-center gap-2 rounded-full border border-[#E6C580]/40 bg-black/35 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#F3D89B] uppercase backdrop-blur-md">
                        <Award className="h-3.5 w-3.5" />
                        <span>Our Story &amp; Heritage</span>
                    </div>

                    <h1 className="animate-fade-in-up stagger-2 mt-5 max-w-3xl font-serif text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Curating Sanctuaries of{' '}
                        <span className="text-[#E6C580] italic">
                            Khmer Hospitality
                        </span>
                    </h1>

                    <p className="animate-fade-in-up stagger-3 mt-4 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
                        Founded in Cambodia, GrandStay Hotels &amp; Resorts was
                        born from a simple vision: to unite timeless Cambodian
                        warmth with world-class architectural elegance across
                        the Kingdom’s most iconic destinations.
                    </p>
                </div>
            </section>

            {/* 2. LIVE STATS STRIP */}
            <section className="border-b border-stone-200/80 bg-white/85 dark:border-stone-800/80 dark:bg-[#161411]">
                <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
                    <div className="animate-fade-in-up stagger-1 border-b border-stone-200/70 px-4 py-6 text-center odd:border-r sm:py-7 lg:border-r lg:border-b-0 dark:border-stone-800/70">
                        <div className="font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            {destinationCount}
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Iconic Destinations
                        </div>
                    </div>

                    <div className="animate-fade-in-up stagger-2 border-b border-stone-200/70 px-4 py-6 text-center odd:border-r sm:py-7 lg:border-r lg:border-b-0 dark:border-stone-800/70">
                        <div className="font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            {roomsCountDisplay}
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Curated Suites &amp; Rooms
                        </div>
                    </div>

                    <div className="animate-fade-in-up stagger-3 px-4 py-6 text-center odd:border-r sm:py-7 lg:border-r dark:border-stone-800/70">
                        <div className="flex items-center justify-center gap-1.5 font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            <span>{avgRatingDisplay}</span>
                            <Star className="h-5 w-5 fill-[#C9A050] text-[#C9A050]" />
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Verified Guest Rating
                        </div>
                    </div>

                    <div className="animate-fade-in-up stagger-4 px-4 py-6 text-center sm:py-7">
                        <div className="font-serif text-3xl font-semibold text-[#916B29] dark:text-[#E6C580]">
                            24/7
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Dedicated Concierge
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. EDITORIAL HERITAGE STORY */}
            <ScrollRevealSection
                className="py-20 lg:py-24"
                minHeightClass="min-h-[420px]"
                skeleton={
                    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                        <div className="space-y-4 lg:col-span-6">
                            <div className="animate-shimmer h-3 w-28 rounded-full" />
                            <div className="animate-shimmer h-10 w-3/4 rounded-lg" />
                            <div className="animate-shimmer h-4 w-full rounded-lg" />
                            <div className="animate-shimmer h-4 w-5/6 rounded-lg" />
                        </div>
                        <div className="lg:col-span-6">
                            <div className="animate-shimmer h-80 w-full rounded-2xl" />
                        </div>
                    </div>
                }
            >
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    <div className="lg:col-span-6">
                        <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            Founded in Cambodia
                        </span>
                        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                            Timeless Khmer warmth, architectural poise
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                            Beginning along Phnom Penh’s historic riverfront,
                            GrandStay has grown into a collection of intimate
                            residences spanning Angkor’s temple gardens,
                            colonial heritage quarters, and Cambodia’s southern
                            coastline. Each sanctuary is shaped to honor its
                            surroundings while delivering effortless modern
                            comfort.
                        </p>

                        <ul className="mt-7 space-y-3.5">
                            {HERITAGE_HIGHLIGHTS.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-3 text-sm text-stone-700 dark:text-stone-300"
                                >
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-6">
                        <div className="group relative overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-900 shadow-lg dark:border-stone-800">
                            <img
                                src={HERITAGE_IMAGE}
                                alt="GrandStay architectural facade and evening courtyard"
                                loading="lazy"
                                className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-xs font-medium text-stone-100">
                                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E6C580]" />
                                <span>
                                    Flagship · Preah Sisowath Quay, Phnom Penh
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 4. PHILOSOPHY & PILLARS */}
            <ScrollRevealSection
                className="pb-20 lg:pb-24"
                minHeightClass="min-h-[360px]"
                skeleton={
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-12 flex flex-col gap-3">
                            <div className="animate-shimmer h-3 w-36 rounded-full" />
                            <div className="animate-shimmer h-10 w-72 rounded-lg" />
                        </div>
                        <div className="grid gap-6 md:grid-cols-3">
                            {[0, 1, 2].map((i) => (
                                <div
                                    key={i}
                                    className="animate-shimmer h-56 rounded-2xl"
                                />
                            ))}
                        </div>
                    </div>
                }
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                The GrandStay Standard
                            </p>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                                Crafted Around Tranquility
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                            Whether arriving for a cultural expedition or a
                            quiet coastal retreat, every stay is thoughtfully
                            orchestrated from check-in to farewell.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {PILLARS.map((pillar) => {
                            const Icon = pillar.icon;
                            return (
                                <div
                                    key={pillar.number}
                                    className="rounded-2xl border border-stone-200/80 bg-white p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B5893D]/50 hover:shadow-md dark:border-stone-800 dark:bg-[#161411] dark:hover:border-[#D4AD63]/50"
                                >
                                    <div className="mb-6 flex items-center justify-between">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFE7] text-[#B5893D] dark:bg-stone-800/90 dark:text-[#D4AD63]">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <span className="font-mono text-xs font-medium tracking-widest text-stone-400 dark:text-stone-500">
                                            {pillar.number}
                                        </span>
                                    </div>
                                    <h3 className="font-serif text-xl font-medium text-stone-900 dark:text-white">
                                        {pillar.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                                        {pillar.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 5. DESTINATIONS SHOWCASE */}
            <ScrollRevealSection
                className="border-y border-stone-200/80 bg-[#F3EFE7] py-20 lg:py-24 dark:border-stone-800/80 dark:bg-[#161411]"
                minHeightClass="min-h-[520px]"
                skeleton={
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-12 flex flex-col gap-3">
                            <div className="animate-shimmer h-3 w-32 rounded-full" />
                            <div className="animate-shimmer h-10 w-72 rounded-lg" />
                        </div>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <DestinationCardSkeleton key={i} />
                            ))}
                        </div>
                    </div>
                }
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                <Compass className="h-3.5 w-3.5" />
                                <span>Across The Kingdom</span>
                            </span>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                                Our Signature Collection
                            </h2>
                        </div>
                        <p className="max-w-md text-sm text-stone-600 dark:text-stone-400">
                            Explore each Cambodian destination and browse live
                            suites and private villas tailored to your journey.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {displayedDestinations.map((dest) => {
                            const meta = DESTINATION_META[dest.name] ?? {
                                property: `GrandStay ${dest.name}`,
                                tagline: `Curated rooms and signature suites across ${dest.name}.`,
                                fallbackImage: HERO_IMAGE,
                            };
                            const imageSrc =
                                dest.image_path || meta.fallbackImage;
                            const loaded = destLoaded[dest.name] ?? false;

                            return (
                                <div
                                    key={dest.name}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B5893D]/50 hover:shadow-md dark:border-stone-800 dark:bg-[#11100E] dark:hover:border-[#D4AD63]/50"
                                >
                                    <div className="relative h-48 w-full overflow-hidden bg-stone-900">
                                        {!loaded && (
                                            <div
                                                aria-hidden="true"
                                                className="animate-shimmer absolute inset-0 rounded-none"
                                            />
                                        )}
                                        <img
                                            src={imageSrc}
                                            alt={`${meta.property} in ${dest.name}`}
                                            loading="lazy"
                                            onLoad={() =>
                                                handleDestLoaded(dest.name)
                                            }
                                            className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
                                                loaded
                                                    ? 'opacity-100'
                                                    : 'opacity-0'
                                            }`}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                                            <span className="inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.18em] text-[#E6C580] uppercase">
                                                <MapPin className="h-3 w-3" />
                                                <span>{dest.name}</span>
                                            </span>
                                            {dest.starting_price !== null && (
                                                <span className="font-mono text-xs font-semibold text-white">
                                                    From $
                                                    {Number(
                                                        dest.starting_price,
                                                    ).toFixed(0)}
                                                    /night
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between p-6">
                                        <div>
                                            <h3 className="font-serif text-xl font-medium text-stone-900 dark:text-white">
                                                {meta.property}
                                            </h3>
                                            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                                                {meta.tagline}
                                            </p>
                                        </div>

                                        <div className="mt-6 flex items-center justify-between border-t border-stone-200/70 pt-4 dark:border-stone-800/80">
                                            <span className="text-xs text-stone-500 dark:text-stone-400">
                                                {dest.rooms_count !== null
                                                    ? `${dest.rooms_count} ${
                                                          dest.rooms_count === 1
                                                              ? 'Room & Suite'
                                                              : 'Rooms & Suites'
                                                      }`
                                                    : 'Curated Collection'}
                                            </span>
                                            <Link
                                                href={`/suites?destination=${encodeURIComponent(dest.name)}`}
                                                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#916B29] uppercase transition-colors hover:text-[#B5893D] dark:text-[#D4AD63] dark:hover:text-[#E6C580]"
                                            >
                                                <span>Explore Suites</span>
                                                <ArrowRight className="h-3.5 w-3.5" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 6. BOTTOM CTA */}
            <ScrollRevealSection
                className="py-20 lg:py-24"
                minHeightClass="min-h-[260px]"
                skeleton={
                    <div className="mx-auto max-w-3xl space-y-4 px-4 text-center sm:px-6 lg:px-8">
                        <div className="animate-shimmer mx-auto h-10 w-2/3 rounded-lg" />
                        <div className="animate-shimmer mx-auto h-4 w-3/4 rounded-lg" />
                    </div>
                }
            >
                <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <h2 className="font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                        Begin Your Stay With GrandStay
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                        Explore our curated suites and private pool villas with
                        instant confirmation, or plan your itinerary with our
                        24/7 concierge.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="/suites"
                            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#916B29] dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                        >
                            <span>Explore Suites &amp; Rooms</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/concierge"
                            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-7 py-3.5 text-sm font-medium text-stone-800 transition-colors hover:border-[#B5893D]/60 hover:text-[#916B29] dark:border-stone-700 dark:bg-[#161411] dark:text-stone-200 dark:hover:border-[#D4AD63]/60 dark:hover:text-[#E6C580]"
                        >
                            <Sparkles className="h-4 w-4 text-[#B5893D] dark:text-[#D4AD63]" />
                            <span>Ask AI Concierge</span>
                        </Link>
                    </div>
                </div>
            </ScrollRevealSection>
        </HotelLayout>
    );
}
