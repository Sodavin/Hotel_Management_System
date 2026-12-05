import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Calendar,
    Compass,
    Crown,
    MapPin,
    Sparkles,
    Star,
} from 'lucide-react';
import { useState } from 'react';
import { ScrollRevealSection } from '@/components/hotel/scroll-reveal-section';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';

const HERO_IMAGE =
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Angkor_Wat_with_its_reflection_%28cropped%29.jpg/1280px-Angkor_Wat_with_its_reflection_%28cropped%29.jpg';

const VIBE_FILTERS = [
    { key: 'all', label: 'All Regions' },
    { key: 'river', label: 'River & Capital' },
    { key: 'heritage', label: 'Temples & Heritage' },
    { key: 'coast', label: 'Coast & Islands' },
];

const DESTINATION_GUIDE = {
    'Phnom Penh': {
        vibe: 'river',
        subtitle: 'The Mekong Metropolis',
        bestSeason: 'Nov – Mar · Cool & Dry',
        overview:
            'Where the Mekong, Tonle Sap, and Bassac rivers meet, Phnom Penh blends gilded royal palace grounds and historic hilltop pagodas with breezy riverfront promenades, colonial boulevards, and vibrant contemporary dining.',
        places: [
            {
                name: 'Royal Palace & Silver Pagoda',
                category: 'Royal Heritage',
                distance: '5 min from Riverside',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Royal_Palace%2C_Phnom_Penh_Cambodia_3.jpg/1280px-Royal_Palace%2C_Phnom_Penh_Cambodia_3.jpg',
                overview:
                    'Cambodia’s ceremonial heart features sweeping golden Khmer spires, manicured tropical courtyards, and the Silver Pagoda floored with over 5,000 hand-crafted silver tiles.',
            },
            {
                name: 'Sisowath Quay & Mekong Riverfront',
                category: 'Riverfront Promenade',
                distance: 'Steps from Resort',
                image: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Sisowath_Quay_Phnom_Penh_Cambodia.jpg',
                overview:
                    'A lively palm-lined esplanade overlooking the Mekong confluence, framed by traditional wooden sunset cruise boats, riverside cafes, and historic Wat Ounalom.',
            },
            {
                name: 'Wat Phnom',
                category: 'Historic Temple Hill',
                distance: '8 min drive',
                image: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Wat_Phnom-Phnom_Penh-Cambodia.jpg',
                overview:
                    'Rising 27 meters above the city inside a leafy park, Phnom Penh’s 14th-century namesake sanctuary marks the legendary founding site of the capital.',
            },
        ],
    },
    'Siem Reap': {
        vibe: 'heritage',
        subtitle: 'Gateway to the Angkor Empire',
        bestSeason: 'Nov – Feb · Crisp Dawn Skies',
        overview:
            'Set along the tranquil Siem Reap River, this cultural sanctuary opens onto the monumental sandstone temples of the Khmer Empire—pairing ancient UNESCO wonders with shaded village markets and craft ateliers.',
        places: [
            {
                name: 'Angkor Wat',
                category: 'UNESCO World Heritage',
                distance: '15 min drive',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Angkor_Wat_with_its_reflection_%28cropped%29.jpg/1280px-Angkor_Wat_with_its_reflection_%28cropped%29.jpg',
                overview:
                    'The world’s largest religious monument and masterpiece of classical Khmer architecture, mirrored in lotus reflection ponds as dawn illuminates its five iconic towers.',
            },
            {
                name: 'Bayon Temple (Angkor Thom)',
                category: 'Ancient Temple City',
                distance: '20 min drive',
                image: 'https://upload.wikimedia.org/wikipedia/commons/7/7f/Bayon_Angkor_frontal.jpg',
                overview:
                    'Standing at the center of the ancient walled city of Angkor Thom, Bayon captivates visitors with 216 serene stone faces carved across towering sandstone spires.',
            },
            {
                name: 'Ta Prohm',
                category: 'Jungle Sanctuary',
                distance: '25 min drive',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Ta_Prohm_%28III%29.jpg/1280px-Ta_Prohm_%28III%29.jpg',
                overview:
                    'Left largely in the embrace of the forest, colossal silk-cotton tree roots cascade over mossy 12th-century temple corridors and carved stone galleries.',
            },
        ],
    },
    Sihanoukville: {
        vibe: 'coast',
        subtitle: 'Beaches & Southern Islands',
        bestSeason: 'Dec – Apr · Calm Turquoise Seas',
        overview:
            'Framed by forested coastal headlands and warm Gulf of Thailand waters, Sihanoukville offers sweeping white-sand beaches and direct speedboat access to Cambodia’s pristine offshore islands.',
        places: [
            {
                name: 'Long Beach, Koh Rong',
                category: 'Island Beach',
                distance: '45 min speedboat',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Long-beach-kog-rong-cambodia.jpg/1280px-Long-beach-kog-rong-cambodia.jpg',
                overview:
                    'A seven-kilometer stretch of powdery silica white sand and crystal-clear turquoise water, renowned for unspoiled horizons, coral snorkeling, and glowing bioluminescent nights.',
            },
            {
                name: 'Sok San Beach Bay',
                category: 'Tropical Cove',
                distance: '45 min boat',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Sok_San_Beach_bay_Koh_Rong.jpg/1280px-Sok_San_Beach_bay_Koh_Rong.jpg',
                overview:
                    'Sheltered beneath lush emerald jungle hills, Sok San pairs calm waist-deep azure shallows with quiet wooden piers and unhurried island life.',
            },
            {
                name: 'Otres Beach',
                category: 'Mainland Coast',
                distance: '15 min drive',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Otres_Beach_Sihanoukville.jpg/1280px-Otres_Beach_Sihanoukville.jpg',
                overview:
                    'A relaxed casuarina-fringed crescent bay on the southern peninsula, ideal for morning swims, paddleboarding, and sunset dining right on the sand.',
            },
        ],
    },
    Kampot: {
        vibe: 'river',
        subtitle: 'Misty Mountains, Rivers & Pepper Hills',
        bestSeason: 'Nov – Mar · Cool Mountain Air',
        overview:
            'Resting beneath the dramatic ridge of Bokor Mountain, Kampot moves at a peaceful riverside pace—famed for misty highland plateaus, palm-fringed waterways, and world-renowned organic pepper estates.',
        places: [
            {
                name: 'Preah Monivong Bokor National Park',
                category: 'Mountain Plateau',
                distance: '40 min ascent',
                image: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Bokor_view.jpg',
                overview:
                    'Climbing over 1,000 meters above the coastline, Bokor rewards travelers with cool cloud-forest air, sweeping views over Kampot and Phu Quoc, and historic cliffside ruins.',
            },
            {
                name: 'Preaek Tuek Chhu (Kampot River)',
                category: 'Scenic Waterway',
                distance: '5 min from Town',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Praek_Tuek_Chhu_river_in_Kampot_1.jpg/1280px-Praek_Tuek_Chhu_river_in_Kampot_1.jpg',
                overview:
                    'Flowing gently from the Elephant Mountains to the sea, this calm estuary is lined with fishing boats, riverside lodges, and glowing mountain-silhouette sunsets.',
            },
            {
                name: 'Kampot Organic Pepper Estates',
                category: 'Culinary Heritage',
                distance: '25 min drive',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Kampot_Pepper.jpg/1280px-Kampot_Pepper.jpg',
                overview:
                    'Sun-warmed red-earth terraces surrounding Kampot cultivate Cambodia’s protected-origin black, red, and white peppercorns alongside scenic countryside farms.',
            },
        ],
    },
    Battambang: {
        vibe: 'heritage',
        subtitle: 'Cambodia’s Cultural & Colonial Heart',
        bestSeason: 'Nov – Feb · Mild River Breezes',
        overview:
            'Set along the Sangkae River in northwest Cambodia, Battambang charms travelers with its preserved French-Indochine architecture, ancient hilltop sanctuaries, and lush emerald countryside.',
        places: [
            {
                name: 'Old Stone Bridge & Colonial Quarter',
                category: 'Living Architecture',
                distance: '5 min walk',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Spean_Thmor_Chas_and_Battambang_City_Hall.jpg/1280px-Spean_Thmor_Chas_and_Battambang_City_Hall.jpg',
                overview:
                    'Anchored by early-20th-century civic landmarks and pastel shophouses, Battambang’s historic core is filled with local art galleries, heritage cafes, and riverside charm.',
            },
            {
                name: 'Wat Banan Hilltop Temple',
                category: '11th-Century Ruins',
                distance: '30 min drive',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Phnom_Banan_temple.jpg/1280px-Phnom_Banan_temple.jpg',
                overview:
                    'Perched atop a steep laterite staircase, this 11th-century five-tower Angkorian sanctuary overlooks peaceful orchards, palm trees, and winding river valleys.',
            },
            {
                name: 'Phnom Sampeau & Countryside',
                category: 'Sacred Limestone Hill',
                distance: '25 min drive',
                image: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Surrounding_countryside_at_Phnom_Sampeau_%28Battambang%2C_Cambodia_2011%29.jpg',
                overview:
                    'Rising dramatically above a patchwork of bright green rice paddies, Phnom Sampeau’s clifftop pagodas and limestone caves offer panoramic countryside vistas.',
            },
        ],
    },
    Kep: {
        vibe: 'coast',
        subtitle: 'Tranquil Beaches & Island Shores',
        bestSeason: 'Nov – Apr · Gentle Sea Breeze',
        overview:
            'Once Cambodia’s mid-century seaside retreat, Kep pairs serene gulf beaches and short boat crossings to Rabbit Island with shaded national-park ridge trails and famous waterfront seafood.',
        places: [
            {
                name: 'Kep Beach',
                category: 'Coastal Crescent',
                distance: '5 min drive',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Kep_Beach.jpg/1280px-Kep_Beach.jpg',
                overview:
                    'A calm, palm-fringed crescent of warm sand tucked beside Kep National Park, perfect for gentle swims, breezy seaside walks, and tranquil gulf sunsets.',
            },
            {
                name: 'Koh Tonsay (Rabbit Island)',
                category: 'Secluded Island Beach',
                distance: '20 min boat ride',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Koh_thonsay_beach.jpg/1280px-Koh_thonsay_beach.jpg',
                overview:
                    'Just off the Kep pier, this car-free tropical island welcomes day-trippers with swaying coconut palms, rustic shoreline hammocks, and shallow emerald waters.',
            },
            {
                name: 'Kep Crab Market & Coastal Dining',
                category: 'Culinary Landmark',
                distance: '5 min drive',
                image: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/Kampot_pepper_crab.jpg',
                overview:
                    'Sitting right over the surf, Kep’s iconic seaside market serves freshly landed blue crab wok-tossed with aromatic green Kampot peppercorns.',
            },
        ],
    },
};

const FALLBACK_DESTINATIONS = Object.entries(DESTINATION_GUIDE).map(
    ([name]) => ({
        name,
        rooms_count: 0,
        suites_count: 0,
        standard_rooms_count: 0,
        starting_price: 0,
        image_path: null,
        avg_rating: 5.0,
        reviews_count: 0,
        signature_suite: null,
    }),
);

export default function DestinationsPage({
    destinations = [],
    stats = {
        totalDestinations: 0,
        totalRooms: 0,
        startingPrice: 0,
        avgRating: 5.0,
    },
}) {
    const [heroLoaded, setHeroLoaded] = useState(false);
    const [activeVibe, setActiveVibe] = useState('all');
    const [loadedImages, setLoadedImages] = useState({});

    const allDestinations =
        destinations.length > 0 ? destinations : FALLBACK_DESTINATIONS;

    const filteredDestinations =
        activeVibe === 'all'
            ? allDestinations
            : allDestinations.filter((d) => {
                  const guide = DESTINATION_GUIDE[d.name];
                  return (guide?.vibe ?? 'river') === activeVibe;
              });

    const destinationCount = String(
        stats.totalDestinations > 0
            ? stats.totalDestinations
            : allDestinations.length,
    ).padStart(2, '0');

    const totalPlacesCount = allDestinations.reduce((sum, d) => {
        return sum + (DESTINATION_GUIDE[d.name]?.places?.length ?? 0);
    }, 0);

    const startingPriceDisplay =
        stats.startingPrice > 0
            ? `$${Number(stats.startingPrice).toFixed(0)}`
            : '$110';

    const avgRatingDisplay = Number(stats.avgRating ?? 5.0).toFixed(1);

    const markImageLoaded = (key) =>
        setLoadedImages((prev) => ({ ...prev, [key]: true }));

    const openAiConcierge = () => {
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event('open-ai-concierge'));
        }
    };

    return (
        <HotelLayout transparentNavbar>
            <Head title="Destinations" />

            {/* 1. HERO SECTION */}
            <section className="relative flex min-h-[60vh] items-end overflow-x-clip pt-32 pb-16 sm:pb-20">
                {!heroLoaded && (
                    <div
                        aria-hidden="true"
                        className="animate-shimmer absolute inset-0 rounded-none"
                    />
                )}
                <img
                    src={HERO_IMAGE}
                    alt="Angkor Wat reflected in lotus ponds in Cambodia"
                    onLoad={() => setHeroLoaded(true)}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                        heroLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-[#11100E]/92" />

                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="animate-fade-in-up stagger-1 inline-flex items-center gap-2 rounded-full border border-[#E6C580]/40 bg-black/35 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#F3D89B] uppercase backdrop-blur-md">
                        <Compass className="h-3.5 w-3.5" />
                        <span>Destination Guide · Cambodia</span>
                    </div>

                    <h1 className="animate-fade-in-up stagger-2 mt-5 max-w-3xl font-serif text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Extraordinary Places{' '}
                        <span className="text-[#E6C580] italic">
                            Across Cambodia
                        </span>
                    </h1>

                    <p className="animate-fade-in-up stagger-3 mt-4 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
                        Explore the landmarks, beaches, temples, and riverfronts
                        that define each destination—from Angkor Wat in Siem
                        Reap to Koh Rong and Kep’s coastal shores.
                    </p>
                </div>
            </section>

            {/* 2. DESTINATION OVERVIEW STRIP */}
            <section className="border-b border-stone-200/80 bg-white/85 dark:border-stone-800/80 dark:bg-[#161411]">
                <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
                    <div className="animate-fade-in-up stagger-1 border-b border-stone-200/70 px-4 py-6 text-center odd:border-r sm:py-7 lg:border-r lg:border-b-0 dark:border-stone-800/70">
                        <div className="font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            {destinationCount}
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Cambodian Regions
                        </div>
                    </div>

                    <div className="animate-fade-in-up stagger-2 border-b border-stone-200/70 px-4 py-6 text-center odd:border-r sm:py-7 lg:border-r lg:border-b-0 dark:border-stone-800/70">
                        <div className="font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            {totalPlacesCount}
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Extraordinary Places
                        </div>
                    </div>

                    <div className="animate-fade-in-up stagger-3 px-4 py-6 text-center odd:border-r sm:py-7 lg:border-r dark:border-stone-800/70">
                        <div className="font-serif text-3xl font-semibold text-[#916B29] dark:text-[#E6C580]">
                            {startingPriceDisplay}
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Stays Starting From
                        </div>
                    </div>

                    <div className="animate-fade-in-up stagger-4 px-4 py-6 text-center sm:py-7">
                        <div className="flex items-center justify-center gap-1.5 font-serif text-3xl font-semibold text-stone-900 dark:text-white">
                            <span>{avgRatingDisplay}</span>
                            <Star className="h-5 w-5 fill-[#C9A050] text-[#C9A050]" />
                        </div>
                        <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                            Guest Satisfaction
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. FILTER & QUICK JUMP BAR */}
            <section className="border-b border-stone-200/70 bg-[#FAF8F5] py-7 dark:border-stone-800/70 dark:bg-[#11100E]">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <div
                        role="group"
                        aria-label="Filter destinations by landscape"
                        className="flex flex-wrap gap-2"
                    >
                        {VIBE_FILTERS.map((filter) => (
                            <button
                                key={filter.key}
                                type="button"
                                onClick={() => setActiveVibe(filter.key)}
                                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                                    activeVibe === filter.key
                                        ? 'bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                        : 'border border-stone-200 bg-white text-stone-700 hover:border-[#B5893D]/60 dark:border-stone-800 dark:bg-[#191714] dark:text-stone-300 dark:hover:border-[#D4AD63]/60'
                                }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="mr-1 text-[10.5px] font-semibold tracking-[0.16em] text-stone-400 uppercase">
                            Jump to:
                        </span>
                        {filteredDestinations.map((dest) => (
                            <a
                                key={dest.name}
                                href={`#dest-${dest.name.toLowerCase().replace(/\s+/g, '-')}`}
                                className="rounded-lg border border-stone-200/80 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-[#B5893D] hover:text-[#916B29] dark:border-stone-800 dark:bg-[#161411] dark:text-stone-300 dark:hover:border-[#D4AD63] dark:hover:text-[#E6C580]"
                            >
                                {dest.name}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. DESTINATION OVERVIEWS & EXTRAORDINARY PLACE CARDS WITH REAL IMAGES */}
            <div className="divide-y divide-stone-200/80 dark:divide-stone-800/80">
                {filteredDestinations.map((dest, index) => {
                    const guide = DESTINATION_GUIDE[dest.name] ?? {
                        subtitle: 'Curated Cambodian Retreat',
                        bestSeason: 'Nov – Mar',
                        overview: `Discover the culture, landmarks, and timeless Khmer hospitality of ${dest.name}.`,
                        places: [],
                    };

                    const isTinted = index % 2 === 1;
                    const anchorId = `dest-${dest.name.toLowerCase().replace(/\s+/g, '-')}`;

                    return (
                        <ScrollRevealSection
                            key={dest.name}
                            id={anchorId}
                            className={`py-16 lg:py-22 ${
                                isTinted
                                    ? 'bg-[#F3EFE7] dark:bg-[#161411]'
                                    : 'bg-[#FAF8F5] dark:bg-[#11100E]'
                            }`}
                            minHeightClass="min-h-[460px]"
                            skeleton={
                                <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
                                    <div className="space-y-3">
                                        <div className="animate-shimmer h-4 w-32 rounded-full" />
                                        <div className="animate-shimmer h-10 w-64 rounded-lg" />
                                        <div className="animate-shimmer h-16 w-2/3 rounded-lg" />
                                    </div>
                                    <div className="grid gap-6 md:grid-cols-3">
                                        {[0, 1, 2].map((i) => (
                                            <div
                                                key={i}
                                                className="animate-shimmer h-80 rounded-2xl"
                                            />
                                        ))}
                                    </div>
                                </div>
                            }
                        >
                            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                                {/* Destination Header & Overview */}
                                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                                    <div className="max-w-3xl">
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                                                <MapPin className="h-3.5 w-3.5" />
                                                <span>{guide.subtitle}</span>
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white px-2.5 py-0.5 text-[10.5px] font-medium text-stone-600 dark:border-stone-800 dark:bg-[#1C1A16] dark:text-stone-300">
                                                <Calendar className="h-3 w-3 text-[#B5893D] dark:text-[#D4AD63]" />
                                                <span>{guide.bestSeason}</span>
                                            </span>
                                            {dest.starting_price > 0 && (
                                                <span className="rounded-full border border-[#B5893D]/30 bg-[#B5893D]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#916B29] dark:border-[#D4AD63]/30 dark:text-[#E6C580]">
                                                    Stays from $
                                                    {Number(
                                                        dest.starting_price,
                                                    ).toFixed(0)}
                                                    /night
                                                </span>
                                            )}
                                        </div>

                                        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                                            {dest.name}
                                        </h2>

                                        <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
                                            {guide.overview}
                                        </p>
                                    </div>

                                    <div className="flex shrink-0 flex-wrap items-center gap-3">
                                        <Link
                                            href={`/suites?destination=${encodeURIComponent(dest.name)}`}
                                            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#916B29] dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                                        >
                                            <span>
                                                Explore Stays in {dest.name}
                                            </span>
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </Link>

                                        {dest.signature_suite && (
                                            <Link
                                                href={`/suites/${dest.signature_suite.id}`}
                                                className="inline-flex items-center gap-1.5 rounded-full border border-[#B5893D]/40 bg-white/80 px-4 py-2.5 text-xs font-medium text-stone-800 transition-colors hover:border-[#B5893D] hover:text-[#916B29] dark:border-[#D4AD63]/35 dark:bg-[#1C1A16] dark:text-stone-200 dark:hover:border-[#D4AD63] dark:hover:text-[#E6C580]"
                                            >
                                                <Crown className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                                                <span>
                                                    {
                                                        dest.signature_suite
                                                            .room_name
                                                    }
                                                </span>
                                                <ArrowUpRight className="h-3.5 w-3.5" />
                                            </Link>
                                        )}
                                    </div>
                                </div>

                                {/* Extraordinary Places Photo Cards */}
                                {guide.places.length > 0 && (
                                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                                        {guide.places.map((place) => {
                                            const imgKey = `${dest.name}-${place.name}`;
                                            const isLoaded =
                                                loadedImages[imgKey] ?? false;

                                            return (
                                                <article
                                                    key={place.name}
                                                    className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B5893D]/55 hover:shadow-lg dark:border-stone-800 dark:bg-[#191714] dark:hover:border-[#D4AD63]/55"
                                                >
                                                    <div className="relative h-56 w-full shrink-0 overflow-hidden bg-stone-900">
                                                        {!isLoaded && (
                                                            <div
                                                                aria-hidden="true"
                                                                className="animate-shimmer absolute inset-0 rounded-none"
                                                            />
                                                        )}
                                                        <img
                                                            src={place.image}
                                                            alt={`${place.name} in ${dest.name}, Cambodia`}
                                                            loading="lazy"
                                                            onLoad={() =>
                                                                markImageLoaded(
                                                                    imgKey,
                                                                )
                                                            }
                                                            className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
                                                                isLoaded
                                                                    ? 'opacity-100'
                                                                    : 'opacity-0'
                                                            }`}
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/15" />

                                                        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                                                            <span className="rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#E6C580] uppercase backdrop-blur-md">
                                                                {place.category}
                                                            </span>
                                                            <span className="rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md">
                                                                {place.distance}
                                                            </span>
                                                        </div>

                                                        <div className="absolute inset-x-0 bottom-0 p-4">
                                                            <h3 className="font-serif text-xl font-semibold text-white">
                                                                {place.name}
                                                            </h3>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-1 flex-col justify-between p-5">
                                                        <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                                                            {place.overview}
                                                        </p>
                                                    </div>
                                                </article>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </ScrollRevealSection>
                    );
                })}
            </div>

            {/* 5. AI TRAVEL PLANNER CTA */}
            <ScrollRevealSection
                id="destinations-cta"
                className="border-t border-stone-200/80 bg-[#F3EFE7] py-20 lg:py-24 dark:border-stone-800/80 dark:bg-[#161411]"
                minHeightClass="min-h-[260px]"
                skeleton={
                    <div className="mx-auto max-w-3xl space-y-4 px-4 text-center sm:px-6 lg:px-8">
                        <div className="animate-shimmer mx-auto h-10 w-2/3 rounded-lg" />
                        <div className="animate-shimmer mx-auto h-4 w-3/4 rounded-lg" />
                    </div>
                }
            >
                <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Curated Concierge Planning</span>
                    </span>
                    <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                        Ready to visit these extraordinary places?
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                        Browse suites across all six Cambodian regions or ask
                        our 24/7 AI Concierge to match your itinerary with the
                        ideal GrandStay sanctuary.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="/suites"
                            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#916B29] dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                        >
                            <span>Browse All Suites</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <button
                            type="button"
                            onClick={openAiConcierge}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-stone-300 bg-white px-7 py-3.5 text-sm font-medium text-stone-800 transition-colors hover:border-[#B5893D]/60 hover:text-[#916B29] dark:border-stone-700 dark:bg-[#11100E] dark:text-stone-200 dark:hover:border-[#D4AD63]/60 dark:hover:text-[#E6C580]"
                        >
                            <Sparkles className="h-4 w-4 text-[#B5893D] dark:text-[#D4AD63]" />
                            <span>Ask AI Concierge</span>
                        </button>
                    </div>
                </div>
            </ScrollRevealSection>
        </HotelLayout>
    );
}
