import { Link } from '@inertiajs/react';
import { ArrowUpRight, MapPin, Sparkles, Star, Users } from 'lucide-react';
export function RoomPreviewCard({ room, availableCount = null }) {
    const displayedAmenities = room.amenities.slice(0, 3);
    const remainingAmenities = Math.max(0, room.amenities.length - 3);
    const isSuite = room.room_category === 'suite';
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-[#B5893D]/55 hover:shadow-[0_14px_30px_-10px_rgba(28,25,23,0.12)] dark:border-stone-800 dark:bg-[#181613] dark:hover:border-[#D4AD63]/50 dark:hover:shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)]">
            {/* Fixed-height Media Frame */}
            <div className="relative h-44 w-full shrink-0 overflow-hidden bg-stone-200 dark:bg-stone-800">
                {room.image_path ? (
                    <img
                        src={room.image_path}
                        alt={room.room_name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-xs text-stone-400">
                        GrandStay Suite
                    </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

                {/* Top Badges */}
                <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1 truncate rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-md">
                        <MapPin className="h-2.5 w-2.5 shrink-0 text-[#E6C580]" />
                        <span className="truncate">{room.destination}</span>
                    </span>
                    <div className="flex shrink-0 items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-950/75 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-300 backdrop-blur-md">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            {availableCount !== null
                                ? `${availableCount} Available`
                                : 'Available'}
                        </span>
                        <span className="rounded-full border border-white/25 bg-white/15 px-2 py-0.5 font-mono text-[9.5px] font-medium tracking-wider text-white backdrop-blur-md">
                            #{room.room_number}
                        </span>
                    </div>
                </div>

                {/* Bottom Room Type & Featured Badges */}
                <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5">
                    <span className="rounded-sm bg-[#C9A050] px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.15em] text-stone-950 uppercase">
                        {room.room_type}
                    </span>
                    {room.is_featured && (
                        <span className="inline-flex items-center gap-1 rounded-sm border border-[#E6C580]/40 bg-stone-950/75 px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.12em] text-[#E6C580] uppercase backdrop-blur-md">
                            <Sparkles className="h-2.5 w-2.5" />
                            Featured
                        </span>
                    )}
                </div>
            </div>

            {/* Content with fixed-height sections */}
            <div className="flex flex-1 flex-col p-4">
                {/* Fixed-height Title & Rating */}
                <div className="flex h-12 items-start justify-between gap-2">
                    <h3 className="line-clamp-2 font-serif text-lg leading-snug font-semibold text-stone-900 transition-colors duration-300 ease-out group-hover:text-[#916B29] dark:text-stone-100 dark:group-hover:text-[#E6C580]">
                        {room.room_name}
                    </h3>
                    <div className="flex shrink-0 items-center gap-1 rounded-full bg-[#B5893D]/10 px-2 py-0.5 text-[11px] font-semibold text-[#916B29] dark:bg-[#D4AD63]/15 dark:text-[#E6C580]">
                        <Star className="h-3 w-3 fill-current" />
                        <span>{room.rating.toFixed(1)}</span>
                    </div>
                </div>

                {/* Fixed-height Description */}
                <div className="mt-1.5 h-8">
                    {room.description && (
                        <p className="line-clamp-2 text-xs leading-4 text-stone-600 dark:text-stone-400">
                            {room.description}
                        </p>
                    )}
                </div>

                {/* Fixed-height Amenities */}
                <div className="mt-3 flex h-12 flex-wrap content-start gap-1 overflow-hidden">
                    {displayedAmenities.map((amenity) => (
                        <span
                            key={amenity}
                            className="rounded-md border border-stone-200 bg-stone-50 px-1.5 py-0.5 text-[10px] text-stone-600 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-300"
                        >
                            {amenity}
                        </span>
                    ))}
                    {remainingAmenities > 0 && (
                        <span className="rounded-md px-1 py-0.5 text-[10px] text-stone-400">
                            +{remainingAmenities} more
                        </span>
                    )}
                </div>

                {/* Fixed-height Footer Price & Capacity */}
                <div className="mt-auto flex h-14 items-end justify-between border-t border-stone-100 pt-3 dark:border-stone-800/80">
                    <div>
                        <div className="flex items-center gap-1 text-[10.5px] text-stone-500 dark:text-stone-400">
                            <Users className="h-3 w-3" />
                            <span>
                                Up to {room.max_adults} Adults
                                {room.max_children > 0
                                    ? ` · ${room.max_children} Child`
                                    : ''}
                                {room.size_sqm ? ` · ${room.size_sqm} m²` : ''}
                            </span>
                        </div>
                        <div className="mt-0.5 flex items-baseline gap-1">
                            <span className="font-mono text-base font-semibold text-stone-900 dark:text-white">
                                ${room.price_per_night.toFixed(0)}
                            </span>
                            <span className="text-[11px] text-stone-500 dark:text-stone-400">
                                / night
                            </span>
                        </div>
                    </div>

                    <Link
                        href={`/suites/${room.id}`}
                        aria-label={`View details for ${room.room_name}`}
                        className="inline-flex items-center gap-1 rounded-full border border-stone-200 px-3 py-1 text-[11px] font-medium text-stone-800 transition-all duration-300 ease-out group-hover:border-stone-900 group-hover:bg-stone-900 group-hover:text-white dark:border-stone-700 dark:text-stone-200 dark:group-hover:border-[#D4AD63] dark:group-hover:bg-[#D4AD63] dark:group-hover:text-stone-950"
                    >
                        <span>{isSuite ? 'View Suite' : 'View Room'}</span>
                        <ArrowUpRight className="h-3 w-3 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                </div>
            </div>
        </article>
    );
}
