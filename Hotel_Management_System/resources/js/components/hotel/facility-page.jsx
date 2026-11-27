import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Clock,
    Dumbbell,
    Flag,
    Flame,
    Flower2,
    MapPin,
    Shirt,
    Sparkles,
    Waves,
} from 'lucide-react';
import { useState } from 'react';
import { ScrollRevealSection } from '@/components/hotel/scroll-reveal-section';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';

const ALL_FACILITIES = [
    {
        slug: 'mekong-view-pool',
        title: 'Mekong View Pool',
        href: '/facilities/mekong-view-pool',
        icon: Waves,
    },
    {
        slug: 'gym',
        title: 'Fitness & Gym',
        href: '/facilities/gym',
        icon: Dumbbell,
    },
    {
        slug: 'steam-and-sauna',
        title: 'Steam & Sauna',
        href: '/facilities/steam-and-sauna',
        icon: Flame,
    },
    {
        slug: 'laundry',
        title: 'Laundry & Valet',
        href: '/facilities/laundry',
        icon: Shirt,
    },
    {
        slug: 'golf',
        title: 'Golf Privileges',
        href: '/facilities/golf',
        icon: Flag,
    },
    {
        slug: 'spa-and-massage',
        title: 'Spa & Massage',
        href: '/facilities/spa-and-massage',
        icon: Flower2,
    },
];

export function FacilityPage({
    slug,
    pageTitle,
    eyebrow,
    titlePrefix,
    titleAccent,
    subtitle,
    heroImage,
    heroAlt,
    specs,
    overviewLabel,
    overviewTitle,
    overviewDescription,
    highlights,
    detailImage,
    detailAlt,
    detailCaption,
    offeringsLabel,
    offeringsTitle,
    offeringsDescription,
    offeringsNote,
    offerings,
    ctaTitle,
    ctaDescription,
    ctaPrimaryLabel = 'Explore Suites & Rooms',
    ctaPrimaryHref = '/suites',
}) {
    const [heroLoaded, setHeroLoaded] = useState(false);
    const otherFacilities = ALL_FACILITIES.filter((f) => f.slug !== slug);

    return (
        <HotelLayout transparentNavbar>
            <Head title={pageTitle} />

            {/* 1. HERO */}
            <section className="relative flex min-h-[58vh] items-end overflow-x-clip pt-32 pb-16 sm:pb-20">
                {!heroLoaded && (
                    <div
                        aria-hidden="true"
                        className="animate-shimmer absolute inset-0 rounded-none"
                    />
                )}
                <img
                    src={heroImage}
                    alt={heroAlt}
                    onLoad={() => setHeroLoaded(true)}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                        heroLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-[#11100E]/92" />

                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="animate-fade-in-up stagger-1 inline-flex items-center gap-2 rounded-full border border-[#E6C580]/40 bg-black/35 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#F3D89B] uppercase backdrop-blur-md">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{eyebrow}</span>
                    </div>

                    <h1 className="animate-fade-in-up stagger-2 mt-5 max-w-3xl font-serif text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {titlePrefix}{' '}
                        <span className="text-[#E6C580] italic">
                            {titleAccent}
                        </span>
                    </h1>

                    <p className="animate-fade-in-up stagger-3 mt-4 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
                        {subtitle}
                    </p>
                </div>
            </section>

            {/* 2. QUICK SPECS STRIP */}
            <section className="border-b border-stone-200/80 bg-white/85 dark:border-stone-800/80 dark:bg-[#161411]">
                <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-stone-200/70 px-4 sm:px-6 lg:grid-cols-4 lg:px-8 dark:divide-stone-800/70">
                    {specs.map((spec, i) => (
                        <div
                            key={spec.label}
                            className={`animate-fade-in-up stagger-${i + 1} px-4 py-6 text-center sm:py-7`}
                        >
                            <div className="text-[10px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                {spec.label}
                            </div>
                            <div className="mt-1.5 font-serif text-xl font-semibold text-stone-900 sm:text-2xl dark:text-white">
                                {spec.value}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 3. EDITORIAL OVERVIEW */}
            <ScrollRevealSection
                className="py-20 lg:py-24"
                minHeightClass="min-h-[420px]"
            >
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    <div className="lg:col-span-6">
                        <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            {overviewLabel}
                        </span>
                        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                            {overviewTitle}
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                            {overviewDescription}
                        </p>

                        <ul className="mt-7 space-y-3.5">
                            {highlights.map((item) => (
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
                                src={detailImage}
                                alt={detailAlt}
                                loading="lazy"
                                className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                            {detailCaption && (
                                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-xs font-medium text-stone-100">
                                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E6C580]" />
                                    <span>{detailCaption}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </ScrollRevealSection>

            {/* 4. SIGNATURE OFFERINGS */}
            <ScrollRevealSection
                className="border-y border-stone-200/80 bg-[#F3EFE7] py-20 lg:py-24 dark:border-stone-800/80 dark:bg-[#161411]"
                minHeightClass="min-h-[360px]"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            {offeringsLabel}
                        </span>
                        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                            {offeringsTitle}
                        </h2>
                        {offeringsDescription && (
                            <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                                {offeringsDescription}
                            </p>
                        )}
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {offerings.map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className={`animate-fade-in-up stagger-${i + 1} flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 transition-colors hover:border-[#B5893D]/50 dark:border-stone-800 dark:bg-[#191714] dark:hover:border-[#D4AD63]/40`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B5893D]/12 text-[#B5893D] dark:bg-[#D4AD63]/15 dark:text-[#E6C580]">
                                                <Icon className="h-5 w-5" />
                                            </div>
                                            {item.tag && (
                                                <span className="inline-flex items-center gap-1 rounded-full border border-stone-200 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-stone-500 uppercase dark:border-stone-700 dark:text-stone-400">
                                                    <Clock className="h-3 w-3 text-[#B5893D] dark:text-[#D4AD63]" />
                                                    {item.tag}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="mt-5 font-serif text-xl font-semibold text-stone-900 dark:text-white">
                                            {item.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {offeringsNote && (
                        <p className="mt-10 text-center text-xs leading-relaxed tracking-wide text-stone-500 italic dark:text-stone-500">
                            {offeringsNote}
                        </p>
                    )}
                </div>
            </ScrollRevealSection>

            {/* 5. CTA & OTHER FACILITIES */}
            <section className="py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl border border-stone-200/80 bg-[#181613] px-6 py-12 text-center sm:px-12 sm:py-16 dark:border-stone-800">
                        <span className="text-[11px] font-semibold tracking-[0.22em] text-[#E6C580] uppercase">
                            GrandStay Privileges
                        </span>
                        <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-medium text-white sm:text-4xl">
                            {ctaTitle}
                        </h2>
                        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-300">
                            {ctaDescription}
                        </p>
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                            <Link
                                href={ctaPrimaryHref}
                                className="inline-flex items-center gap-2 rounded-full bg-[#B5893D] px-7 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C9A050]"
                            >
                                <span>{ctaPrimaryLabel}</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                            <Link
                                href="/concierge"
                                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-white/20"
                            >
                                <Sparkles className="h-3.5 w-3.5 text-[#E6C580]" />
                                <span>Ask AI Concierge</span>
                            </Link>
                        </div>
                    </div>

                    <div className="mt-16">
                        <div className="mb-6 flex items-center justify-between">
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-stone-500 uppercase dark:text-stone-400">
                                More Hotel Facilities
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                            {otherFacilities.map((facility) => {
                                const Icon = facility.icon;
                                return (
                                    <Link
                                        key={facility.slug}
                                        href={facility.href}
                                        className="group flex items-center gap-3 rounded-xl border border-stone-200/90 bg-white px-4 py-3.5 transition-colors hover:border-[#B5893D] dark:border-stone-800 dark:bg-[#191714] dark:hover:border-[#D4AD63]"
                                    >
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B5893D]/12 text-[#B5893D] transition-colors group-hover:bg-[#B5893D]/20 dark:bg-[#D4AD63]/15 dark:text-[#E6C580]">
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <span className="text-xs font-semibold text-stone-800 group-hover:text-[#B5893D] dark:text-stone-200 dark:group-hover:text-[#E6C580]">
                                            {facility.title}
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </HotelLayout>
    );
}
