
import { useMemo, useState } from 'react';
import { Sparkles, BedDouble, Crown, ArrowRight } from 'lucide-react';
import { RoomPreviewCard } from '@/components/hotel/room-preview-card';

function getAccommodationType(room) {
    const type = room.room_type?.toLowerCase() ?? '';

    return type.includes('suite') || type.includes('presidential')
        ? 'suite'
        : 'room';
}

export function SuiteAndRooms({ rooms = [], destinations = [] }) {
    const [activeTab, setActiveTab] = useState('room');

    const roomCounts = useMemo(() => ({
        room: rooms.filter((room) => getAccommodationType(room) === 'room').length,
        suite: rooms.filter((room) => getAccommodationType(room) === 'suite').length,
    }), [rooms]);

    const filteredRooms = useMemo(() => {
        return rooms.filter((room) => getAccommodationType(room) === activeTab);
    }, [rooms, activeTab]);

    return (
        <section className="mx-auto max-w-7xl px-4 pt-24 pb-24 sm:px-6 lg:px-8">

            {/* ================= HERO SECTION ================= */}
            <div className="relative overflow-hidden rounded-[2rem] border border-stone-800/80 bg-[#181613] px-6 py-12 sm:px-10 sm:py-16">

                {/* Background Decoration */}
                <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#C9A050]/10 blur-[100px]" />
                <div className="pointer-events-none absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-[#C9A050]/5 blur-[100px]" />

                <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">

                    <div>
                        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AD63]">
                            <Sparkles size={14} />
                            Stay a little more
                        </span>

                        <h1 className="mt-5 max-w-3xl font-serif text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                            A room for every
                            <span className="text-[#D4AD63]">
                                {' '}kind of escape.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-sm leading-7 text-stone-400 sm:text-base">
                            Find your place to unwind, from riverside city
                            suites to quiet villas close to Cambodia’s
                            most treasured destinations.
                        </p>
                    </div>

                    {/* Total Stays */}
                    <div className="flex items-center gap-5 border-t border-stone-700/70 pt-6 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">

                        <span className="font-serif text-5xl text-white">
                            {String(rooms.length).padStart(2, '0')}
                        </span>

                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">
                                Thoughtfully
                            </p>
                            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">
                                Curated Stays
                            </p>
                        </div>
                    </div>

                </div>
            </div>


            {/* ================= COLLECTION SECTION ================= */}
            <div className="mt-20">

                {/* Section Heading */}
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

                    <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B5893D]">
                            Find your favourite
                        </span>

                        <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                            The rooms & suites
                        </h2>

                        <p className="mt-3 max-w-md text-sm leading-6 text-stone-500 dark:text-stone-400">
                            Discover thoughtfully designed spaces
                            made for comfort, relaxation and unforgettable stays.
                        </p>
                    </div>

                    {/* ================= CATEGORY TABS ================= */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

                        <div
                            role="tablist"
                            aria-label="Choose accommodation type"
                            className="inline-flex w-full items-center rounded-2xl border border-stone-200 bg-stone-100/70 p-1.5 dark:border-stone-800 dark:bg-[#1B1916] sm:w-auto"
                        >

                            {/* ROOMS TAB */}
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === 'room'}
                                onClick={() => setActiveTab('room')}
                                className={`group relative flex flex-1 items-center justify-center gap-2.5 rounded-xl px-5 py-3 transition-all duration-300 sm:flex-none ${
                                    activeTab === 'room'
                                        ? 'bg-white text-[#A47B35] shadow-sm dark:bg-[#30291E] dark:text-[#E6C580]'
                                        : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                }`}
                            >
                                <BedDouble
                                    size={17}
                                    strokeWidth={1.8}
                                />

                                <span className="text-sm font-semibold">
                                    Rooms
                                </span>

                                <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                                    activeTab === 'room'
                                        ? 'bg-[#C9A050]/15 text-[#A47B35] dark:text-[#E6C580]'
                                        : 'bg-stone-200 text-stone-500 dark:bg-stone-800'
                                }`}>
                                    {roomCounts.room}
                                </span>
                            </button>

                            {/* SUITES TAB */}
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === 'suite'}
                                onClick={() => setActiveTab('suite')}
                                className={`group relative flex flex-1 items-center justify-center gap-2.5 rounded-xl px-5 py-3 transition-all duration-300 sm:flex-none ${
                                    activeTab === 'suite'
                                        ? 'bg-white text-[#A47B35] shadow-sm dark:bg-[#30291E] dark:text-[#E6C580]'
                                        : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                }`}
                            >
                                <Crown
                                    size={17}
                                    strokeWidth={1.8}
                                />

                                <span className="text-sm font-semibold">
                                    Suites
                                </span>

                                <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                                    activeTab === 'suite'
                                        ? 'bg-[#C9A050]/15 text-[#A47B35] dark:text-[#E6C580]'
                                        : 'bg-stone-200 text-stone-500 dark:bg-stone-800'
                                }`}>
                                    {roomCounts.suite}
                                </span>
                            </button>

                        </div>
                    </div>
                </div>


                {/* ================= RESULTS HEADER ================= */}
                <div className="mt-10 flex items-center justify-between border-b border-stone-200 pb-4 dark:border-stone-800">

                    <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C9A050]" />

                        <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                            Showing {activeTab === 'room' ? 'Rooms' : 'Suites'}
                        </p>

                        <span className="text-xs text-stone-400">
                            ({filteredRooms.length} properties)
                        </span>
                    </div>

                    <p className="hidden text-xs text-stone-500 dark:text-stone-400 sm:block">
                        {destinations.length > 0
                            ? `${destinations.length} destinations in Cambodia`
                            : 'Made for memorable stays'}
                    </p>
                </div>


                {/* ================= ROOM CARDS ================= */}
                {filteredRooms.length > 0 ? (

                    <div
                        key={activeTab}
                        id="all-suites"
                        className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {filteredRooms.map((room, index) => (
                            <article
                                key={room.id}
                                className="animate-fade-in-up"
                                style={{
                                    animationDelay: `${index * 80}ms`,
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
                            </article>
                        ))}
                    </div>

                ) : (

                    /* Empty State */
                    <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 px-6 py-20 text-center dark:border-stone-800">

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C9A050]/10 text-[#B5893D]">
                            {activeTab === 'room'
                                ? <BedDouble size={28} strokeWidth={1.5} />
                                : <Crown size={28} strokeWidth={1.5} />
                            }
                        </div>

                        <h3 className="mt-6 font-serif text-2xl text-stone-900 dark:text-white">
                            No {activeTab === 'room' ? 'rooms' : 'suites'} available
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500 dark:text-stone-400">
                            We are currently updating our collection.
                            Please check back soon for new stays.
                        </p>

                        <button
                            type="button"
                            onClick={() => setActiveTab(
                                activeTab === 'room' ? 'suite' : 'room'
                            )}
                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#B5893D] transition-colors hover:text-[#916B29]"
                        >
                            Explore {activeTab === 'room' ? 'Suites' : 'Rooms'}
                            <ArrowRight size={16} />
                        </button>

                    </div>
                )}

            </div>
        </section>
    );
}

export default SuiteAndRooms;
