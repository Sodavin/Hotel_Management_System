import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Award,
    CheckCircle2,
    Compass,
    MapPin,
    Quote,
    ShieldCheck,
    Sparkles,
    Star,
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
import { register } from '@/routes';
const HERO_IMAGE =
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=2000&q=80';
const CONCIERGE_PROMPTS = [
    'Find a riverview suite in Phnom Penh under $200/night',
    'Which Angkor villa includes temple shuttles for 3 guests?',
    'Check my booking status for GST-2026-8941',
];
export default function Home({ featuredRooms, destinations, reviews, stats }) {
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
            <section className="relative flex min-h-[92vh] items-center justify-center overflow-x-clip pt-28 pb-12">
                {!heroLoaded && (
                    <div
                        aria-hidden="true"
                        className="animate-shimmer absolute inset-0 rounded-none"
                    />
                )}
                <img
                    src={HERO_IMAGE}
                    alt="GrandStay Luxury Resort Infinity Pool"
                    onLoad={() => setHeroLoaded(true)}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${heroLoaded ? 'opacity-100' : 'opacity-0'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-[#11100E]/90" />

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
                        pool pavilions minutes from Angkor Wat — reserve your
                        stay with instant confirmation.
                    </p>

                    <div className="animate-fade-in-up stagger-4 mt-16 sm:mt-20">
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
                    <div className="animate-fade-in-up stagger-1 px-4 py-6 text-center sm:py-7">
                        <div className="font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            {stats.totalDestinations}
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Iconic Destinations
                        </div>
                    </div>

                    <div className="animate-fade-in-up stagger-2 px-4 py-6 text-center sm:py-7">
                        <div className="font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            {stats.totalRooms}
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Curated Suites &amp; Villas
                        </div>
                    </div>

                    <div className="animate-fade-in-up stagger-3 px-4 py-6 text-center sm:py-7">
                        <div className="flex items-center justify-center gap-1.5 font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            <span>{stats.avgRating.toFixed(1)}</span>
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
                            Gemini AI Concierge
                        </div>
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 3. SIGNATURE SUITES & ROOMS PREVIEW */}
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
                        <RoomGridSkeleton count={8} />
                    </div>
                }
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                The Collection
                            </span>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-5xl dark:text-white">
                                Signature Suites &amp; Villas
                            </h2>
                        </div>

                        {/* Interactive Destination Filter Pills */}
                        <div className="flex flex-wrap gap-2">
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

                    {/* Rooms grid — 4 cards per row on desktop */}
                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {roomsLoading
                            ? Array.from({
                                  length: Math.min(visibleRooms.length || 4, 8),
                              }).map((_, i) => (
                                  <RoomCardSkeleton
                                      key={`sk-${i}`}
                                      className={`stagger-${Math.min(i + 1, 6)}`}
                                  />
                              ))
                            : visibleRooms.map((room, i) => (
                                  <div
                                      key={room.id}
                                      className={`animate-fade-in-up h-full stagger-${Math.min(i + 1, 8)}`}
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
                            . Try selecting &ldquo;All Featured&rdquo; or
                            explore destinations below.
                        </div>
                    )}
                </div>
            </ScrollRevealSection>

            {/* 4. DESTINATIONS SHOWCASE */}
            <ScrollRevealSection
                id="destinations"
                className="border-y border-stone-200/80 bg-[#F3EFE7] py-20 lg:py-24 dark:border-stone-800/80 dark:bg-[#161411]"
                minHeightClass="min-h-[580px]"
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
                                <span>Explore Cambodia</span>
                            </span>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-5xl dark:text-white">
                                Six Remarkable Settings
                            </h2>
                        </div>
                        <p className="max-w-md text-sm text-stone-600 dark:text-stone-400">
                            Every GrandStay property is crafted to reflect its
                            local heritage, from French colonial residences to
                            oceanfront bungalows.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {destinations.map((dest, i) => {
                            const loaded = destLoaded[dest.name] ?? false;
                            return (
                                <button
                                    key={dest.name}
                                    type="button"
                                    onClick={() => {
                                        selectCity(dest.name);
                                        document
                                            .getElementById('suites')
                                            ?.scrollIntoView({
                                                behavior: 'smooth',
                                            });
                                    }}
                                    className={`animate-fade-in-up stagger-${Math.min(i + 1, 8)} group relative flex h-64 w-full items-end overflow-hidden rounded-2xl bg-stone-900 p-6 text-left`}
                                >
                                    {!loaded && (
                                        <DestinationCardSkeleton className="absolute inset-0 h-full w-full rounded-none p-0" />
                                    )}

                                    {dest.image_path && (
                                        <img
                                            src={dest.image_path}
                                            alt={dest.name}
                                            loading="lazy"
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
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                                    <div className="relative z-10 flex w-full items-end justify-between">
                                        <div>
                                            <div className="flex items-center gap-1 text-[11px] font-medium text-[#E6C580]">
                                                <MapPin className="h-3 w-3" />
                                                <span>
                                                    {dest.rooms_count}{' '}
                                                    {dest.rooms_count === 1
                                                        ? 'Property'
                                                        : 'Properties'}
                                                </span>
                                            </div>
                                            <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                                                {dest.name}
                                            </h3>
                                        </div>

                                        <div className="text-right">
                                            <span className="block text-[10px] tracking-wider text-stone-300 uppercase">
                                                From
                                            </span>
                                            <span className="font-mono text-base font-semibold text-white">
                                                $
                                                {dest.starting_price.toFixed(0)}
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 5. EXPERIENCES & GEMINI AI CONCIERGE PREVIEW */}
            <ScrollRevealSection
                id="experiences"
                className="py-20 lg:py-24"
                minHeightClass="min-h-[460px]"
                skeleton={
                    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                        <div className="space-y-4 lg:col-span-6">
                            <div className="animate-shimmer h-3 w-36 rounded-full" />
                            <div className="animate-shimmer h-12 w-3/4 rounded-lg" />
                            <div className="animate-shimmer h-4 w-full rounded-lg" />
                            <div className="animate-shimmer h-4 w-5/6 rounded-lg" />
                            <div className="animate-shimmer h-10 w-44 rounded-full" />
                        </div>
                        <div className="lg:col-span-6">
                            <div className="animate-shimmer h-80 w-full rounded-2xl" />
                        </div>
                    </div>
                }
            >
                <div
                    id="concierge"
                    className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
                >
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                        {/* Editorial Left */}
                        <div className="lg:col-span-6">
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                Intelligent Hospitality
                            </span>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-5xl dark:text-white">
                                Meet Your 24/7{' '}
                                <span className="text-[#B5893D] italic dark:text-[#E6C580]">
                                    Gemini AI
                                </span>{' '}
                                Concierge
                            </h2>
                            <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                                Plan your itinerary, discover hidden dining gems
                                near the Crab Market or Royal Palace, compare
                                suite amenities, and verify reservations
                                instantly in natural conversation.
                            </p>

                            <ul className="mt-7 space-y-3.5 text-sm text-stone-700 dark:text-stone-300">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <span>
                                        Personalized suite matching by budget,
                                        party size, and destination
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <span>
                                        Instant booking status &amp; check-in
                                        policy lookups
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                    <span>
                                        Seamless instant checkout with ABA KHQR,
                                        Visa, or Wing
                                    </span>
                                </li>
                            </ul>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href={register()}
                                    className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#B5893D] dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                                >
                                    <span>Create Guest Account</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </div>

                        {/* Visual Concierge Card Right */}
                        <div className="lg:col-span-6">
                            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xl sm:p-8 dark:border-stone-800 dark:bg-[#181613]">
                                <div className="flex items-center justify-between border-b border-stone-100 pb-4 dark:border-stone-800">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B5893D]/15 text-[#B5893D] dark:bg-[#D4AD63]/20 dark:text-[#E6C580]">
                                            <Sparkles className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-stone-900 dark:text-white">
                                                GrandStay AI Concierge
                                            </div>
                                            <div className="text-[11px] text-emerald-600 dark:text-emerald-400">
                                                ● Online · Powered by Gemini AI
                                            </div>
                                        </div>
                                    </div>
                                    <span className="rounded-full border border-stone-200 px-2.5 py-0.5 font-mono text-[10px] text-stone-500 dark:border-stone-700 dark:text-stone-400">
                                        PREVIEW
                                    </span>
                                </div>

                                <div className="mt-5 space-y-4">
                                    <div className="rounded-xl rounded-tl-none bg-stone-100 p-4 text-xs leading-relaxed text-stone-700 dark:bg-stone-900 dark:text-stone-300">
                                        &ldquo;Welcome to GrandStay. Looking for
                                        a Mekong sunset balcony in Phnom Penh or
                                        a secluded villa near Angkor Wat? Tell
                                        me your dates and preferences.&rdquo;
                                    </div>

                                    <div className="space-y-2 pt-2">
                                        <div className="text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                                            Try asking our concierge
                                        </div>
                                        {CONCIERGE_PROMPTS.map((prompt) => (
                                            <div
                                                key={prompt}
                                                className="flex items-center justify-between rounded-lg border border-stone-200/80 bg-[#FAF8F5] px-3.5 py-2.5 text-xs text-stone-700 dark:border-stone-800 dark:bg-[#12100E] dark:text-stone-300"
                                            >
                                                <span>{prompt}</span>
                                                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 6. GUEST STORIES / REVIEWS */}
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
                                      className={`animate-fade-in-up stagger-${Math.min(i + 1, 8)} flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-stone-800 dark:bg-[#191714]`}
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
                </div>
            </ScrollRevealSection>
        </HotelLayout>
    );
}
