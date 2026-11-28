import {
    ArrowRight,
    ArrowUpDown,
    BedDouble,
    Crown,
    MapPin,
    RotateCcw,
    Search,
    Sparkles,
    Users,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Dropdown } from '@/components/hotel/dropdown';
import { RoomPreviewCard } from '@/components/hotel/room-preview-card';

function readInitialFilters() {
    if (typeof window === 'undefined') {
        return {
            type: 'all',
            destination: 'all',
            q: '',
            guests: 'all',
            sort: 'featured',
        };
    }

    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get('type');
    const sortParam = params.get('sort');
    const guestsParam = params.get('guests');

    return {
        type: typeParam === 'suite' ? 'suite' : 'room',
        destination: params.get('destination') || 'all',
        q: params.get('q') || '',
        guests: ['2', '4', '6'].includes(guestsParam) ? guestsParam : 'all',
        sort: ['featured', 'price_asc', 'price_desc', 'rating'].includes(
            sortParam,
        )
            ? sortParam
            : 'featured',
    };
}

const SUITES_HERO_IMAGE =
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=2000&q=80';

const GUEST_OPTIONS = [
    { value: 'all', label: 'Any guests' },
    { value: '2', label: '2+ guests' },
    { value: '4', label: '4+ guests' },
    { value: '6', label: '6+ guests' },
];

const SORT_OPTIONS = [
    { value: 'featured', label: 'Featured first' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
];

export function SuiteAndRooms({ rooms = [], destinations = [] }) {
    const initial = useMemo(() => readInitialFilters(), []);
    const [heroLoaded, setHeroLoaded] = useState(false);
    const [activeTab, setActiveTab] = useState(initial.type);
    const [selectedDestination, setSelectedDestination] = useState(
        initial.destination,
    );
    const [searchQuery, setSearchQuery] = useState(initial.q);
    const [minGuests, setMinGuests] = useState(initial.guests);
    const [sortBy, setSortBy] = useState(initial.sort);
    const [viewMode, setViewMode] = useState('all');

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const params = new URLSearchParams();
        if (activeTab === 'suite') params.set('type', 'suite');
        if (selectedDestination !== 'all') {
            params.set('destination', selectedDestination);
        }
        if (searchQuery.trim()) params.set('q', searchQuery.trim());
        if (minGuests !== 'all') params.set('guests', minGuests);
        if (sortBy !== 'featured') params.set('sort', sortBy);

        const query = params.toString();
        const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}`;
        window.history.replaceState(window.history.state, '', nextUrl);
    }, [activeTab, selectedDestination, searchQuery, minGuests, sortBy]);

    const typeCounts = useMemo(() => {
        const roomTypes = new Set();
        const suiteTypes = new Set();
        let roomTotal = 0;
        let suiteTotal = 0;

        for (const room of rooms) {
            const typeKey = (room.room_type || 'Standard').trim().toLowerCase();
            if (room.room_category === 'suite') {
                suiteTypes.add(typeKey);
                suiteTotal += 1;
            } else {
                roomTypes.add(typeKey);
                roomTotal += 1;
            }
        }

        return {
            room: roomTypes.size,
            suite: suiteTypes.size,
            roomTotal,
            suiteTotal,
        };
    }, [rooms]);

    const hasActiveFilters =
        selectedDestination !== 'all' ||
        searchQuery.trim() !== '' ||
        minGuests !== 'all' ||
        sortBy !== 'featured';

    const resetFilters = () => {
        setSelectedDestination('all');
        setSearchQuery('');
        setMinGuests('all');
        setSortBy('featured');
    };

    const { filteredRooms, filteredTypeGroups } = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        const guestThreshold = minGuests === 'all' ? 0 : Number(minGuests);

        const matchingRooms = rooms.filter((room) => {
            if (room.room_category !== activeTab) {
                return false;
            }
            if (
                selectedDestination !== 'all' &&
                room.destination !== selectedDestination
            ) {
                return false;
            }
            if (guestThreshold > 0) {
                const capacity =
                    (room.max_adults ?? 0) + (room.max_children ?? 0);
                if (capacity < guestThreshold) {
                    return false;
                }
            }
            if (query) {
                const haystack = [
                    room.room_name,
                    room.room_number,
                    room.room_type,
                    room.destination,
                    room.description,
                    ...(room.amenities ?? []),
                ]
                    .filter(Boolean)
                    .join(' ')
                    .toLowerCase();
                if (!haystack.includes(query)) {
                    return false;
                }
            }
            return true;
        });

        const sortedRooms = [...matchingRooms].sort((a, b) => {
            switch (sortBy) {
                case 'price_asc':
                    return a.price_per_night - b.price_per_night;
                case 'price_desc':
                    return b.price_per_night - a.price_per_night;
                case 'rating':
                    return (
                        b.rating - a.rating || b.reviews_count - a.reviews_count
                    );
                case 'featured':
                default:
                    if (a.is_featured !== b.is_featured) {
                        return a.is_featured ? -1 : 1;
                    }
                    return a.price_per_night - b.price_per_night;
            }
        });

        const groupsByType = new Map();

        for (const room of sortedRooms) {
            const label = (room.room_type || 'Standard').trim();
            const key = label.toLowerCase();
            const existing = groupsByType.get(key);

            if (!existing) {
                groupsByType.set(key, {
                    key,
                    label,
                    representative: room,
                    count: 1,
                    destinations: room.destination ? [room.destination] : [],
                    startingPrice: Number(room.price_per_night || 0),
                });
            } else {
                existing.count += 1;
                if (
                    room.destination &&
                    !existing.destinations.includes(room.destination)
                ) {
                    existing.destinations.push(room.destination);
                }
                const price = Number(room.price_per_night || 0);
                if (price < existing.startingPrice) {
                    existing.startingPrice = price;
                }
            }
        }

        return {
            filteredRooms: sortedRooms,
            filteredTypeGroups: Array.from(groupsByType.values()),
        };
    }, [rooms, activeTab, selectedDestination, searchQuery, minGuests, sortBy]);

    const activeLabel = activeTab === 'room' ? 'Room Types' : 'Suite Types';

    return (
        <>
            {/* ================= FULL-BLEED HERO SECTION ================= */}
            <section className="relative flex min-h-[68vh] items-center justify-center overflow-x-clip pt-32 pb-16">
                {!heroLoaded && (
                    <div
                        aria-hidden="true"
                        className="animate-shimmer absolute inset-0 rounded-none"
                    />
                )}
                <img
                    src={SUITES_HERO_IMAGE}
                    alt="GrandStay Luxury Suite Interior"
                    onLoad={() => setHeroLoaded(true)}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${heroLoaded ? 'opacity-100' : 'opacity-0'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-[#11100E]/90" />

                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                    <div className="animate-fade-in-up stagger-1 inline-flex items-center gap-2 rounded-full border border-[#E6C580]/40 bg-black/35 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#F3D89B] uppercase backdrop-blur-md">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Stay a Little More</span>
                    </div>

                    <h1 className="animate-fade-in-up stagger-2 mx-auto mt-6 max-w-4xl font-serif text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-6xl lg:text-7xl">
                        A room for every{' '}
                        <span className="text-[#E6C580] italic">
                            kind of escape.
                        </span>
                    </h1>

                    <p className="animate-fade-in-up stagger-3 mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
                        Find your place to unwind, from riverside city suites to
                        quiet villas close to Cambodia&apos;s most treasured
                        destinations.
                    </p>

                    <div className="animate-fade-in-up stagger-4 mt-8 inline-flex items-center gap-4 rounded-full border border-white/15 bg-black/35 px-5 py-2 text-xs text-stone-200 backdrop-blur-md">
                        <span className="font-serif text-lg font-semibold text-[#E6C580]">
                            {String(rooms.length).padStart(2, '0')}
                        </span>
                        <span className="text-[11px] font-medium tracking-[0.16em] text-stone-300 uppercase">
                            Available Rooms &amp; Suites Across{' '}
                            {destinations.length} Destinations
                        </span>
                    </div>
                </div>
            </section>

            {/* ================= COLLECTION SECTION ================= */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div>
                    {/* Section Heading & Category Tabs */}
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <span className="text-[10px] font-bold tracking-[0.24em] text-[#B5893D] uppercase">
                                Find your favourite
                            </span>

                            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                                The rooms &amp; suites
                            </h2>

                            <p className="mt-3 max-w-md text-sm leading-6 text-stone-500 dark:text-stone-400">
                                Discover thoughtfully designed spaces made for
                                comfort, relaxation and unforgettable stays.
                            </p>
                        </div>

                        {/* ================= CATEGORY TABS ================= */}
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                            <div
                                role="tablist"
                                aria-label="Choose accommodation type"
                                className="inline-flex w-full items-center rounded-2xl border border-stone-200 bg-stone-100/70 p-1.5 sm:w-auto dark:border-stone-800 dark:bg-[#1B1916]"
                            >
                                {/* ROOMS TAB */}
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={activeTab === 'room'}
                                    onClick={() => setActiveTab('room')}
                                    className={`group relative flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 transition-all duration-300 sm:flex-none ${
                                        activeTab === 'room'
                                            ? 'bg-white text-[#A47B35] shadow-sm dark:bg-[#30291E] dark:text-[#E6C580]'
                                            : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                    }`}
                                >
                                    <BedDouble size={17} strokeWidth={1.8} />
                                    <span className="text-sm font-semibold">
                                        Rooms
                                    </span>
                                    <span
                                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                                            activeTab === 'room'
                                                ? 'bg-[#C9A050]/15 text-[#A47B35] dark:text-[#E6C580]'
                                                : 'bg-stone-200 text-stone-500 dark:bg-stone-800'
                                        }`}
                                    >
                                        {typeCounts.roomTotal} available
                                    </span>
                                </button>

                                {/* SUITES TAB */}
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={activeTab === 'suite'}
                                    onClick={() => setActiveTab('suite')}
                                    className={`group relative flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 transition-all duration-300 sm:flex-none ${
                                        activeTab === 'suite'
                                            ? 'bg-white text-[#A47B35] shadow-sm dark:bg-[#30291E] dark:text-[#E6C580]'
                                            : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                    }`}
                                >
                                    <Crown size={17} strokeWidth={1.8} />
                                    <span className="text-sm font-semibold">
                                        Suites
                                    </span>
                                    <span
                                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                                            activeTab === 'suite'
                                                ? 'bg-[#C9A050]/15 text-[#A47B35] dark:text-[#E6C580]'
                                                : 'bg-stone-200 text-stone-500 dark:bg-stone-800'
                                        }`}
                                    >
                                        {typeCounts.suiteTotal} available
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* ================= SEARCH, DESTINATION & SORT TOOLBAR ================= */}
                    <div className="mt-8 space-y-4 rounded-2xl border border-stone-200/80 bg-white/70 p-4 backdrop-blur-sm dark:border-stone-800 dark:bg-[#181613]/80">
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_170px_190px]">
                            {/* Search Input */}
                            <div className="relative flex items-center">
                                <Search className="pointer-events-none absolute left-3 h-4 w-4 text-stone-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Search by suite name, destination, or amenity…"
                                    aria-label="Search rooms and suites"
                                    className="h-9 w-full rounded-lg border border-stone-200 bg-white pr-8 pl-9 text-xs text-stone-900 transition-colors outline-none placeholder:text-stone-400 focus:border-[#B5893D] focus:ring-2 focus:ring-[#B5893D]/20 dark:border-stone-700 dark:bg-[#1C1A17] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-[#D4AD63]"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery('')}
                                        aria-label="Clear search"
                                        className="absolute right-2.5 rounded p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                )}
                            </div>

                            {/* Guests Filter */}
                            <Dropdown
                                value={minGuests}
                                onChange={setMinGuests}
                                options={GUEST_OPTIONS}
                                icon={<Users className="h-3.5 w-3.5" />}
                                className="h-9"
                            />

                            {/* Sort Selector */}
                            <Dropdown
                                value={sortBy}
                                onChange={setSortBy}
                                options={SORT_OPTIONS}
                                icon={<ArrowUpDown className="h-3.5 w-3.5" />}
                                className="h-9"
                            />
                        </div>

                        {/* Destination Pills */}
                        {destinations.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2 border-t border-stone-200/70 pt-3 dark:border-stone-800">
                                <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.16em] text-stone-400 uppercase">
                                    <MapPin className="h-3 w-3 text-[#B5893D] dark:text-[#D4AD63]" />
                                    Destinations:
                                </span>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setSelectedDestination('all')
                                    }
                                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                                        selectedDestination === 'all'
                                            ? 'bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                            : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900 dark:border-stone-700 dark:bg-[#1C1A17] dark:text-stone-300 dark:hover:border-stone-500'
                                    }`}
                                >
                                    All ({rooms.length})
                                </button>
                                {destinations.map((dest) => {
                                    const isSelected =
                                        selectedDestination === dest.name;
                                    return (
                                        <button
                                            key={dest.name}
                                            type="button"
                                            onClick={() =>
                                                setSelectedDestination(
                                                    isSelected
                                                        ? 'all'
                                                        : dest.name,
                                                )
                                            }
                                            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                                                isSelected
                                                    ? 'bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                                    : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900 dark:border-stone-700 dark:bg-[#1C1A17] dark:text-stone-300 dark:hover:border-stone-500'
                                            }`}
                                        >
                                            {dest.name} ({dest.rooms_count})
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* ================= RESULTS HEADER ================= */}
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4 dark:border-stone-800">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />

                            <p className="text-xs font-semibold text-stone-700 dark:text-stone-200">
                                {filteredRooms.length} Available{' '}
                                {activeTab === 'room' ? 'Rooms' : 'Suites'}
                                {selectedDestination !== 'all'
                                    ? ` in ${selectedDestination}`
                                    : ''}
                            </p>

                            <span className="text-xs text-stone-400">
                                ({filteredTypeGroups.length}{' '}
                                {filteredTypeGroups.length === 1
                                    ? 'type'
                                    : 'types'}
                                )
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex items-center gap-1 text-xs font-medium text-[#916B29] transition-colors hover:text-[#B5893D] dark:text-[#E6C580]"
                                >
                                    <RotateCcw className="h-3 w-3" />
                                    Reset filters
                                </button>
                            )}
                            <div className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-100/80 p-0.5 text-[11px] dark:border-stone-800 dark:bg-[#1B1916]">
                                <button
                                    type="button"
                                    onClick={() => setViewMode('all')}
                                    className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                                        viewMode === 'all'
                                            ? 'bg-white text-stone-900 shadow-xs dark:bg-[#30291E] dark:text-[#E6C580]'
                                            : 'text-stone-500 hover:text-stone-900 dark:text-stone-400'
                                    }`}
                                >
                                    All Available ({filteredRooms.length})
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setViewMode('grouped')}
                                    className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                                        viewMode === 'grouped'
                                            ? 'bg-white text-stone-900 shadow-xs dark:bg-[#30291E] dark:text-[#E6C580]'
                                            : 'text-stone-500 hover:text-stone-900 dark:text-stone-400'
                                    }`}
                                >
                                    By Type ({filteredTypeGroups.length})
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* ================= ROOM / SUITE SHOWCASE ================= */}
                    {filteredRooms.length > 0 ? (
                        viewMode === 'all' ? (
                            <div
                                key={`all-${activeTab}-${selectedDestination}-${sortBy}`}
                                id="all-suites"
                                className={`mt-7 grid grid-cols-1 gap-6 ${
                                    filteredRooms.length === 1
                                        ? 'md:max-w-xl'
                                        : filteredRooms.length === 2
                                          ? 'md:grid-cols-2'
                                          : 'sm:grid-cols-2 lg:grid-cols-3'
                                }`}
                            >
                                {filteredRooms.map((room, index) => (
                                    <div
                                        key={room.id}
                                        className="animate-fade-in-up"
                                        style={{
                                            animationDelay: `${Math.min(index, 8) * 60}ms`,
                                            animationFillMode: 'both',
                                        }}
                                    >
                                        <RoomPreviewCard
                                            room={{
                                                ...room,
                                                image_path:
                                                    room.image_path ??
                                                    room.images?.[0] ??
                                                    null,
                                            }}
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div
                                key={`grouped-${activeTab}-${selectedDestination}-${sortBy}`}
                                id="all-suites"
                                className={`mt-7 grid grid-cols-1 gap-6 ${
                                    filteredTypeGroups.length === 1
                                        ? 'md:max-w-xl'
                                        : filteredTypeGroups.length === 2
                                          ? 'md:grid-cols-2'
                                          : 'sm:grid-cols-2 lg:grid-cols-3'
                                }`}
                            >
                                {filteredTypeGroups.map((group, index) => (
                                    <div
                                        key={group.key}
                                        className="animate-fade-in-up flex flex-col gap-3"
                                        style={{
                                            animationDelay: `${index * 80}ms`,
                                            animationFillMode: 'both',
                                        }}
                                    >
                                        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                                            <div>
                                                <h3 className="font-serif text-xl font-semibold text-stone-900 dark:text-white">
                                                    {group.label}
                                                </h3>
                                                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                                                    {group.count}{' '}
                                                    {group.count === 1
                                                        ? 'room'
                                                        : 'rooms'}{' '}
                                                    available in{' '}
                                                    {group.destinations.join(
                                                        ', ',
                                                    )}
                                                </p>
                                            </div>
                                            <span className="text-xs text-stone-500 dark:text-stone-400">
                                                From $
                                                {group.startingPrice.toFixed(0)}
                                                /night
                                            </span>
                                        </div>
                                        <RoomPreviewCard
                                            availableCount={group.count}
                                            room={{
                                                ...group.representative,
                                                image_path:
                                                    group.representative
                                                        .image_path ??
                                                    group.representative
                                                        .images?.[0] ??
                                                    null,
                                            }}
                                        />
                                    </div>
                                ))}</div
                            >
                        )
                    ) : (
                        /* Empty State */
                        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 px-6 py-20 text-center dark:border-stone-800">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C9A050]/10 text-[#B5893D]">
                                {activeTab === 'room' ? (
                                    <BedDouble size={28} strokeWidth={1.5} />
                                ) : (
                                    <Crown size={28} strokeWidth={1.5} />
                                )}
                            </div>

                            <h3 className="mt-6 font-serif text-2xl text-stone-900 dark:text-white">
                                No matching stays found
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500 dark:text-stone-400">
                                Try clearing your search or adjusting the
                                destination and guest filters to see more rooms
                                and suites.
                            </p>

                            <button
                                type="button"
                                onClick={resetFilters}
                                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#B5893D] transition-colors hover:text-[#916B29] dark:text-[#E6C580]"
                            >
                                Reset all filters
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}

export default SuiteAndRooms;
