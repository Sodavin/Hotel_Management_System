import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Award,
    BedDouble,
    Building2,
    CheckCircle2,
    Compass,
    Dumbbell,
    Flag,
    Flame,
    Flower2,
    Landmark,
    Leaf,
    MapPin,
    Phone,
    Quote,
    ShieldCheck,
    Shirt,
    Sparkles,
    Star,
    Waves,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HeroSearchBar } from '@/components/hotel/hero-search-bar';
import { RoomPreviewCard } from '@/components/hotel/room-preview-card';
import { ScrollRevealSection } from '@/components/hotel/scroll-reveal-section';
import {
    DestinationCardSkeleton,
    ReviewCardSkeleton,
    RoomCardSkeleton,
    RoomGridSkeleton,
    StatsStripSkeleton,
} from '@/components/hotel/skeletons';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';
import { login, register } from '@/routes';

const HERO_IMAGE =
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=75';

const PAGE_OVERVIEWS = [
    {
        number: '01',
        title: 'Suites & Villas',
        href: '/suites',
        cta: 'Browse Collection',
        icon: BedDouble,
        description:
            'Explore riverfront deluxe rooms, courtyard suites, and presidential sanctuaries with live availability and instant booking.',
    },
    {
        number: '02',
        title: 'Cambodia Destinations',
        href: '/destinations',
        cta: 'Explore Guides',
        icon: Compass,
        description:
            'Discover extraordinary landmarks from Angkor Wat and the Royal Palace to Kep shoreline islands and Bokor highlands.',
    },
    {
        number: '03',
        title: 'Facilities & Wellness',
        href: '/facilities/mekong-view-pool',
        cta: 'View Amenities',
        icon: Waves,
        description:
            'Unwind at the Mekong infinity pool, Khmer herbal spa, steam & sauna, modern gym, championship golf, and valet laundry.',
    },
    {
        number: '04',
        title: '24/7 AI Concierge',
        href: '/concierge',
        cta: 'Open Concierge',
        icon: Sparkles,
        description:
            'Chat with our Gemini AI Concierge for tailored suite recommendations, local dining tips, and instant booking answers.',
    },
    {
        number: '05',
        title: 'Our Heritage',
        href: '/about',
        cta: 'Read Our Story',
        icon: Landmark,
        description:
            'Learn how Cambodian artisans, sustainable sourcing, and architectural serenity shape all six GrandStay sanctuaries.',
    },
    {
        number: '06',
        title: 'Contact & Desk',
        href: '/contact',
        cta: 'Reach Our Team',
        icon: Phone,
        description:
            'Connect with regional desks for airport chauffeurs, temple shuttles, ABA KHQR checkout support, or bespoke itineraries.',
    },
];

const FACILITY_OVERVIEWS = [
    {
        title: 'Mekong View Pool',
        href: '/facilities/mekong-view-pool',
        hours: '06:00 AM - 10:00 PM',
        icon: Waves,
        description:
            'Heated infinity edge overlooking the riverfront with private cabanas and chilled herbal refreshments.',
    },
    {
        title: 'Spa & Massage',
        href: '/facilities/spa-and-massage',
        hours: '09:00 AM - 09:30 PM',
        icon: Flower2,
        description:
            'Traditional Khmer botanical therapies, aromatic lotus oil rituals, and private couples pavilions.',
    },
    {
        title: 'Fitness & Gym',
        href: '/facilities/gym',
        hours: '24-Hour Keycard Access',
        icon: Dumbbell,
        description:
            'Technogym cardio, free weights, sunlit yoga terrace, and personal training sessions on request.',
    },
    {
        title: 'Steam & Sauna',
        href: '/facilities/steam-and-sauna',
        hours: '07:00 AM - 10:00 PM',
        icon: Flame,
        description:
            'Eucalyptus steam sanctuaries, cedarwood dry saunas, and chilled plunge basins for post-temple recovery.',
    },
    {
        title: 'Championship Golf',
        href: '/facilities/golf',
        hours: '06:30 AM - 06:00 PM',
        icon: Flag,
        description:
            'Privileged tee-time transfers to Cambodia premier fairways with caddie service and club rental.',
    },
    {
        title: 'Valet Laundry',
        href: '/facilities/laundry',
        hours: 'Same-Day Express',
        icon: Shirt,
        description:
            'Eco-gentle garment pressing, silk care, and express 4-hour turnaround delivered discreetly to your suite.',
    },
];

const HERITAGE_PILLARS = [
    {
        icon: Landmark,
        title: 'Authentic Khmer Craft',
        summary:
            'Hand-carved teak, Angkor sandstone reliefs, and locally woven silk interiors across every sanctuary.',
    },
    {
        icon: Leaf,
        title: 'Locally Sourced Table',
        summary:
            'Kampot pepper, Mekong river harvests, and organic produce crafted into Khmer and international menus.',
    },
    {
        icon: Building2,
        title: 'Six Iconic Settings',
        summary:
            'One unified collection spanning Phnom Penh, Siem Reap, Sihanoukville, Kampot, Battambang, and Kep.',
    },
];

const DESTINATION_SPOTS = {
    'Phnom Penh': 'Royal Palace & Sisowath Riverfront',
    'Siem Reap': 'Angkor Wat & Ta Prohm Sanctuary',
    Sihanoukville: 'Otres Coast & Koh Rong Islands',
    Kampot: 'Bokor Highlands & Pepper Estates',
    Battambang: 'French Quarter & Bamboo Train',
    Kep: 'Kep Beach & Rabbit Island',
};

const CONCIERGE_PROMPTS = [
    'Find a riverview suite in Phnom Penh under $200/night',
    'Which Angkor villa includes temple shuttles for 3 guests?',
    'What spa, pool & wellness perks are included?',
];

export default function Home({
    featuredRooms = [],
    destinations = [],
    reviews = [],
    stats = { totalRooms: 0, totalDestinations: 0, avgRating: 5.0 },
}) {
    const [activeCity, setActiveCity] = useState('All');
    const [heroLoaded, setHeroLoaded] = useState(false);
    const [destLoaded, setDestLoaded] = useState({});
    const [roomsLoading, setRoomsLoading] = useState(false);
    const cityTimerRef = useRef(null);

    const visibleRooms =
        activeCity === 'All'
            ? featuredRooms
            : featuredRooms.filter((r) => r.destination === activeCity);

    useEffect(() => {
        return () => {
            if (cityTimerRef.current) clearTimeout(cityTimerRef.current);
        };
    }, []);

    const selectCity = (city) => {
        setActiveCity(city);
        setRoomsLoading(true);
        if (cityTimerRef.current) clearTimeout(cityTimerRef.current);
        cityTimerRef.current = setTimeout(() => setRoomsLoading(false), 300);
    };

    const handleDestLoaded = (name) =>
        setDestLoaded((prev) => ({ ...prev, [name]: true }));

    return (
        <HotelLayout transparentNavbar>
            <Head title="Luxury Hotels & Resorts in Cambodia" />

            {/* 1. HERO SECTION */}
            <section className="relative flex min-h-[90vh] items-center justify-center overflow-x-clip pt-28 pb-14">
                {!heroLoaded && (
                    <div
                        aria-hidden="true"
                        className="animate-shimmer absolute inset-0 rounded-none"
                    />
                )}
                <img
                    src={HERO_IMAGE}
                    alt="GrandStay Luxury Resort Infinity Pool"
                    decoding="async"
                    fetchPriority="high"
                    onLoad={() => setHeroLoaded(true)}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${heroLoaded ? 'opacity-100' : 'opacity-0'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/68 via-black/48 to-[#11100E]/92" />

                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                    <div className="animate-fade-in-up stagger-1 inline-flex items-center gap-2 rounded-full border border-[#E6C580]/40 bg-black/35 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#F3D89B] uppercase backdrop-blur-md">
                        <Award className="h-3.5 w-3.5" />
                        <span>Cambodia&apos;s Curated Luxury Collection</span>
                    </div>

                    <h1 className="animate-fade-in-up stagger-2 mx-auto mt-6 max-w-4xl font-serif text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-6xl lg:text-7xl">
                        Sanctuaries of{' '}
                        <span className="text-[#E6C580] italic">
                            Khmer Hospitality
                        </span>
                    </h1>

                    <p className="animate-fade-in-up stagger-3 mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
                        From sunrise balconies above the Mekong River to private
                        pool pavilions minutes from Angkor Wat — every GrandStay
                        destination, wellness facility, and AI concierge unified
                        in one effortless journey.
                    </p>

                    <div className="animate-fade-in-up stagger-3 mt-7 flex flex-wrap justify-center gap-3">
                        <Link
                            href="/suites"
                            className="inline-flex items-center gap-2 rounded-full bg-[#D4AD63] px-6 py-3 text-xs font-semibold tracking-wider text-stone-950 uppercase transition hover:bg-[#e5be74]"
                        >
                            <span>Explore Suites &amp; Rooms</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                            href="/destinations"
                            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-md transition hover:bg-white/15"
                        >
                            <Compass className="h-3.5 w-3.5 text-[#E6C580]" />
                            <span>Destinations Guide</span>
                        </Link>
                        <Link
                            href="/concierge"
                            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-md transition hover:bg-white/15"
                        >
                            <Sparkles className="h-3.5 w-3.5 text-[#E6C580]" />
                            <span>AI Concierge</span>
                        </Link>
                    </div>

                    <div className="animate-fade-in-up stagger-4 mt-12 sm:mt-16">
                        <HeroSearchBar
                            destinations={destinations}
                            onSearch={(city) => selectCity(city)}
                        />
                    </div>
                </div>
            </section>

            {/* 2. EDITORIAL TRUST & STATS STRIP */}
            <ScrollRevealSection
                className="border-b border-stone-200/80 bg-white/80 dark:border-stone-800/80 dark:bg-[#161411]"
                minHeightClass="min-h-[104px]"
                skeleton={
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <StatsStripSkeleton />
                    </div>
                }
            >
                <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-stone-200/70 px-4 sm:px-6 lg:grid-cols-4 lg:px-8 dark:divide-stone-800/70">
                    <div className="px-4 py-6 text-center sm:py-7">
                        <div className="font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            {stats.totalDestinations}
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Iconic Destinations
                        </div>
                    </div>

                    <div className="px-4 py-6 text-center sm:py-7">
                        <div className="font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            {stats.totalRooms}
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Curated Suites &amp; Villas
                        </div>
                    </div>

                    <div className="px-4 py-6 text-center sm:py-7">
                        <div className="flex items-center justify-center gap-1.5 font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            <span>
                                {Number(stats.avgRating ?? 5).toFixed(1)}
                            </span>
                            <Star className="h-5 w-5 fill-[#C9A050] text-[#C9A050]" />
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Verified Guest Rating
                        </div>
                    </div>

                    <div className="px-4 py-6 text-center sm:py-7">
                        <div className="font-serif text-3xl font-semibold text-[#916B29] dark:text-[#E6C580]">
                            24/7
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Gemini AI Concierge
                        </div>
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 3. COMPLETE SITE OVERVIEW — EVERY PAGE AT A GLANCE */}
            <ScrollRevealSection
                id="overview"
                className="border-b border-stone-200/80 bg-[#FAF8F5] py-20 lg:py-24 dark:border-stone-800/80 dark:bg-[#11100E]"
                minHeightClass="min-h-[420px]"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                Explore GrandStay
                            </span>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-5xl dark:text-white">
                                Every Chapter of Your Stay
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                            Jump directly to any part of our platform — from
                            suites and destination landmark guides to wellness
                            facilities, heritage, and our 24/7 concierge desk.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {PAGE_OVERVIEWS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className="group flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B5893D]/60 hover:shadow-md dark:border-stone-800 dark:bg-[#171512] dark:hover:border-[#D4AD63]/60"
                                >
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B5893D]/12 text-[#B5893D] dark:bg-[#D4AD63]/15 dark:text-[#E6C580]">
                                                <Icon className="h-5 w-5" />
                                            </div>
                                            <span className="font-mono text-xs text-stone-400 dark:text-stone-500">
                                                {item.number}
                                            </span>
                                        </div>
                                        <h3 className="mt-5 font-serif text-2xl font-medium text-stone-900 dark:text-white">
                                            {item.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                                            {item.description}
                                        </p>
                                    </div>

                                    <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                        <span>{item.cta}</span>
                                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 4. SUITES & ROOMS OVERVIEW + LIVE COLLECTION */}
            <ScrollRevealSection
                id="suites"
                className="py-20 lg:py-24"
                minHeightClass="min-h-[540px]"
                skeleton={
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-12 flex flex-col gap-3">
                            <div className="animate-shimmer h-3 w-28 rounded-full" />
                            <div className="animate-shimmer h-9 w-72 rounded-lg" />
                        </div>
                        <RoomGridSkeleton count={6} />
                    </div>
                }
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                Suites &amp; Rooms Overview
                            </span>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-5xl dark:text-white">
                                Signature Suites &amp; Villas
                            </h2>
                            <p className="mt-2 max-w-xl text-sm text-stone-600 dark:text-stone-400">
                                Filter featured residences by province or view
                                all {stats.totalRooms} rooms and signature
                                suites with instant booking.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={() => selectCity('All')}
                                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                                    activeCity === 'All'
                                        ? 'bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                        : 'border border-stone-200 bg-white text-stone-700 hover:border-stone-400 dark:border-stone-800 dark:bg-[#191714] dark:text-stone-300'
                                }`}
                            >
                                All Featured
                            </button>
                            {destinations.slice(0, 4).map((dest) => (
                                <button
                                    key={dest.name}
                                    type="button"
                                    onClick={() => selectCity(dest.name)}
                                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                                        activeCity === dest.name
                                            ? 'bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                            : 'border border-stone-200 bg-white text-stone-700 hover:border-stone-400 dark:border-stone-800 dark:bg-[#191714] dark:text-stone-300'
                                    }`}
                                >
                                    {dest.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {roomsLoading
                            ? Array.from({
                                  length: Math.min(visibleRooms.length || 3, 6),
                              }).map((_, i) => (
                                  <RoomCardSkeleton
                                      key={`sk-${i}`}
                                      className={`stagger-${Math.min(i + 1, 6)}`}
                                  />
                              ))
                            : visibleRooms.map((room, i) => (
                                  <div
                                      key={room.id}
                                      className={`animate-fade-in-up h-full stagger-${Math.min(i + 1, 6)}`}
                                  >
                                      <RoomPreviewCard room={room} />
                                  </div>
                              ))}
                    </div>

                    {!roomsLoading && visibleRooms.length === 0 && (
                        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-500 dark:border-stone-700 dark:text-stone-400">
                            No featured suites currently displayed for{' '}
                            <span className="font-semibold text-stone-800 dark:text-stone-200">
                                {activeCity}
                            </span>
                            . Try &ldquo;All Featured&rdquo; or explore all
                            rooms on the Suites page.
                        </div>
                    )}

                    <div className="mt-10 flex justify-center">
                        <Link
                            href="/suites"
                            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-xs font-semibold tracking-wider text-stone-900 uppercase transition hover:border-[#B5893D] hover:text-[#B5893D] dark:border-stone-700 dark:bg-[#181613] dark:text-stone-100 dark:hover:border-[#D4AD63] dark:hover:text-[#D4AD63]"
                        >
                            <span>View All Suites &amp; Rooms</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 5. DESTINATIONS GUIDE OVERVIEW */}
            <ScrollRevealSection
                id="destinations"
                className="border-y border-stone-200/80 bg-[#F3EFE7] py-20 lg:py-24 dark:border-stone-800/80 dark:bg-[#161411]"
                minHeightClass="min-h-[560px]"
                skeleton={
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-12 flex flex-col gap-3">
                            <div className="animate-shimmer h-3 w-28 rounded-full" />
                            <div className="animate-shimmer h-9 w-72 rounded-lg" />
                        </div>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <DestinationCardSkeleton key={i} />
                            ))}
                        </div>
                    </div>
                }
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                <Compass className="h-3.5 w-3.5" />
                                <span>Destinations Overview</span>
                            </span>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-5xl dark:text-white">
                                Six Remarkable Settings
                            </h2>
                        </div>
                        <Link
                            href="/destinations"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B5893D] uppercase hover:underline dark:text-[#D4AD63]"
                        >
                            <span>Full Destinations &amp; Landmarks Guide</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {destinations.map((dest, i) => {
                            const loaded = destLoaded[dest.name] ?? false;
                            const spot =
                                DESTINATION_SPOTS[dest.name] ??
                                'Curated Local Sanctuaries';
                            return (
                                <Link
                                    key={dest.name}
                                    href={`/destinations#dest-${dest.name.toLowerCase().replace(/\s+/g, '-')}`}
                                    className={`animate-fade-in-up stagger-${Math.min(i + 1, 6)} group relative flex h-64 w-full items-end overflow-hidden rounded-2xl bg-stone-900 p-6 text-left`}
                                >
                                    {!loaded && (
                                        <DestinationCardSkeleton className="absolute inset-0 h-full w-full rounded-none p-0" />
                                    )}

                                    {dest.image_path && (
                                        <img
                                            src={dest.image_path}
                                            alt={dest.name}
                                            loading="lazy"
                                            decoding="async"
                                            onLoad={() =>
                                                handleDestLoaded(dest.name)
                                            }
                                            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
                                                loaded
                                                    ? 'opacity-100'
                                                    : 'opacity-0'
                                            }`}
                                        />
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                                    <div className="relative z-10 flex w-full items-end justify-between gap-3">
                                        <div>
                                            <div className="flex items-center gap-1 text-[11px] font-medium text-[#E6C580]">
                                                <MapPin className="h-3 w-3" />
                                                <span>
                                                    {dest.rooms_count}{' '}
                                                    {dest.rooms_count === 1
                                                        ? 'Suite'
                                                        : 'Suites'}
                                                </span>
                                            </div>
                                            <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                                                {dest.name}
                                            </h3>
                                            <p className="mt-0.5 text-xs text-stone-300">
                                                {spot}
                                            </p>
                                        </div>

                                        <div className="shrink-0 text-right">
                                            <span className="block text-[10px] tracking-wider text-stone-300 uppercase">
                                                From
                                            </span>
                                            <span className="font-mono text-base font-semibold text-white">
                                                $
                                                {Number(
                                                    dest.starting_price ?? 0,
                                                ).toFixed(0)}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 6. FACILITIES & WELLNESS OVERVIEW (ALL 6 FACILITY PAGES) */}
            <ScrollRevealSection
                id="facilities"
                className="bg-[#151311] py-20 text-stone-200 lg:py-24"
                minHeightClass="min-h-[460px]"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#D4AD63] uppercase">
                                Facilities &amp; Wellness Overview
                            </span>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-white sm:text-5xl">
                                Designed Around Restoration
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-relaxed text-stone-400">
                            Every stay includes curated access to our infinity
                            pools, holistic Khmer spa, athletic studio, sauna
                            sanctuaries, and concierge amenities.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {FACILITY_OVERVIEWS.map((facility) => {
                            const Icon = facility.icon;
                            return (
                                <Link
                                    key={facility.title}
                                    href={facility.href}
                                    className="group flex flex-col justify-between rounded-2xl border border-stone-800 bg-[#1B1815] p-6 transition hover:border-[#D4AD63]/60"
                                >
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AD63]/15 text-[#E6C580]">
                                                <Icon className="h-5 w-5" />
                                            </div>
                                            <span className="font-mono text-[11px] text-stone-400">
                                                {facility.hours}
                                            </span>
                                        </div>
                                        <h3 className="mt-5 font-serif text-xl font-medium text-white">
                                            {facility.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-stone-400">
                                            {facility.description}
                                        </p>
                                    </div>
                                    <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#D4AD63] uppercase">
                                        <span>Explore Facility</span>
                                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 7. HERITAGE (/about) & 24/7 AI CONCIERGE (/concierge) SPOTLIGHT */}
            <ScrollRevealSection
                id="concierge"
                className="py-20 lg:py-24"
                minHeightClass="min-h-[460px]"
                skeleton={
                    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                        <div className="space-y-4 lg:col-span-6">
                            <div className="animate-shimmer h-3 w-36 rounded-full" />
                            <div className="animate-shimmer h-12 w-3/4 rounded-lg" />
                            <div className="animate-shimmer h-4 w-full rounded-lg" />
                        </div>
                        <div className="lg:col-span-6">
                            <div className="animate-shimmer h-80 w-full rounded-2xl" />
                        </div>
                    </div>
                }
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
                        {/* Left: About / Heritage Overview */}
                        <div className="lg:col-span-6">
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                About GrandStay
                            </span>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-5xl dark:text-white">
                                Rooted in{' '}
                                <span className="text-[#B5893D] italic dark:text-[#E6C580]">
                                    Cambodian
                                </span>{' '}
                                Grace
                            </h2>
                            <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                                Crafted in partnership with Cambodian artisans
                                and architectural preservationists, each
                                GrandStay sanctuary pairs tranquil Khmer warmth
                                with effortless modern technology.
                            </p>

                            <div className="mt-7 space-y-4">
                                {HERITAGE_PILLARS.map((pillar) => {
                                    const Icon = pillar.icon;
                                    return (
                                        <div
                                            key={pillar.title}
                                            className="flex items-start gap-3.5 rounded-2xl border border-stone-200/80 bg-white p-4 dark:border-stone-800 dark:bg-[#171512]"
                                        >
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B5893D]/12 text-[#B5893D] dark:bg-[#D4AD63]/15 dark:text-[#E6C580]">
                                                <Icon className="h-4.5 w-4.5" />
                                            </div>
                                            <div>
                                                <div className="font-serif text-lg font-medium text-stone-900 dark:text-white">
                                                    {pillar.title}
                                                </div>
                                                <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                                                    {pillar.summary}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href="/about"
                                    className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#B5893D] dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                                >
                                    <span>Explore About Us</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                                <Link
                                    href={register()}
                                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3 text-xs font-semibold tracking-wider text-stone-700 uppercase transition hover:border-stone-500 dark:border-stone-700 dark:text-stone-200"
                                >
                                    <span>Join Membership</span>
                                </Link>
                            </div>
                        </div>

                        {/* Right: Gemini AI Concierge Overview Card */}
                        <div className="lg:col-span-6">
                            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl sm:p-8 dark:border-stone-800 dark:bg-[#181613]">
                                <div className="flex items-center justify-between border-b border-stone-100 pb-4 dark:border-stone-800">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B5893D]/15 text-[#B5893D] dark:bg-[#D4AD63]/20 dark:text-[#E6C580]">
                                            <Sparkles className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-stone-900 dark:text-white">
                                                GrandStay Gemini AI Concierge
                                            </div>
                                            <div className="text-[11px] text-emerald-600 dark:text-emerald-400">
                                                ● Online &middot; Live Suite
                                                Inventory
                                            </div>
                                        </div>
                                    </div>
                                    <Link
                                        href="/concierge"
                                        className="rounded-full border border-[#B5893D]/40 px-3 py-1 font-mono text-[10px] font-semibold text-[#B5893D] uppercase transition hover:bg-[#B5893D]/10 dark:border-[#D4AD63]/40 dark:text-[#E6C580]"
                                    >
                                        Open Chat
                                    </Link>
                                </div>

                                <div className="mt-5 space-y-4">
                                    <div className="rounded-xl rounded-tl-none bg-stone-100 p-4 text-xs leading-relaxed text-stone-700 dark:bg-stone-900 dark:text-stone-300">
                                        &ldquo;Welcome to GrandStay. Ask me to
                                        match a riverview suite in Phnom Penh,
                                        plan an Angkor Wat temple getaway, or
                                        check resort spa &amp; dining
                                        perks.&rdquo;
                                    </div>

                                    <ul className="space-y-2.5 pt-1 text-xs text-stone-700 dark:text-stone-300">
                                        <li className="flex items-center gap-2.5">
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                            <span>
                                                Instant suite comparisons across
                                                all 6 destinations
                                            </span>
                                        </li>
                                        <li className="flex items-center gap-2.5">
                                            <ShieldCheck className="h-4 w-4 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                            <span>
                                                Seamless ABA KHQR, Visa, Wing
                                                Pay &amp; Pay at Hotel support
                                            </span>
                                        </li>
                                    </ul>

                                    <div className="space-y-2 pt-2">
                                        <div className="text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                                            Try asking on our Concierge page
                                        </div>
                                        {CONCIERGE_PROMPTS.map((prompt) => (
                                            <Link
                                                key={prompt}
                                                href="/concierge"
                                                className="flex items-center justify-between rounded-xl border border-stone-200/80 bg-[#FAF8F5] px-3.5 py-2.5 text-xs text-stone-700 transition hover:border-[#B5893D]/50 dark:border-stone-800 dark:bg-[#12100E] dark:text-stone-300 dark:hover:border-[#D4AD63]/50"
                                            >
                                                <span>{prompt}</span>
                                                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 8. GUEST REVIEWS + CONTACT DESK OVERVIEW */}
            <ScrollRevealSection
                id="reviews"
                className="border-t border-stone-200/80 bg-white/70 py-20 lg:py-24 dark:border-stone-800/80 dark:bg-[#151310]"
                minHeightClass="min-h-[380px]"
                skeleton={
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto mb-12 flex flex-col items-center gap-3">
                            <div className="animate-shimmer h-3 w-28 rounded-full" />
                            <div className="animate-shimmer h-8 w-64 rounded-lg" />
                        </div>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <ReviewCardSkeleton key={i} />
                            ))}
                        </div>
                    </div>
                }
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            Guest Reflections
                        </span>
                        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                            Stories From Recent Stays
                        </h2>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {reviews.length > 0
                            ? reviews.map((review, i) => (
                                  <figure
                                      key={review.id}
                                      className={`animate-fade-in-up stagger-${Math.min(i + 1, 6)} flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-stone-800 dark:bg-[#191714]`}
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

                                          <blockquote className="mt-4 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                                              &ldquo;{review.comment}&rdquo;
                                          </blockquote>
                                      </div>

                                      <figcaption className="mt-6 border-t border-stone-100 pt-4 dark:border-stone-800">
                                          <div className="text-sm font-semibold text-stone-900 dark:text-white">
                                              {review.guest_name}
                                          </div>
                                          <div className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                              {review.room_name} &middot;{' '}
                                              {review.destination}
                                          </div>
                                      </figcaption>
                                  </figure>
                              ))
                            : Array.from({ length: 3 }).map((_, i) => (
                                  <ReviewCardSkeleton key={i} />
                              ))}
                    </div>

                    {/* Contact & Portal Closing Overview Card */}
                    <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-3xl border border-stone-800/80 bg-[#151311] p-8 text-stone-200 sm:p-10 lg:flex-row lg:items-center">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#D4AD63] uppercase">
                                <Phone className="h-3.5 w-3.5" />
                                <span>Hospitality Desk &amp; Guest Portal</span>
                            </span>
                            <h3 className="mt-2 font-serif text-3xl font-medium text-white">
                                Need a Custom Itinerary or Assistance?
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-stone-400">
                                Reach our 24/7 Contact Desk across all six
                                Cambodian provinces for private airport pickups,
                                celebration dining, or sign in to manage your
                                existing bookings and receipts.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full bg-[#D4AD63] px-6 py-3 text-xs font-semibold tracking-wider text-stone-950 uppercase transition hover:bg-[#e5be74]"
                            >
                                <span>Contact Desk</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                            <Link
                                href={login()}
                                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-white/10"
                            >
                                <span>Guest Sign In</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </ScrollRevealSection>
        </HotelLayout>
    );
}
