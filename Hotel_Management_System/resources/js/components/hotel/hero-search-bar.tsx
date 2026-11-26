import { Calendar, MapPin, Search, Users } from 'lucide-react';
import { useState } from 'react';
import {
    DatePickerInput,
    addDaysToDateString,
    diffNights,
    formatLocalDate,
} from '@/components/hotel/calendar';
import { Dropdown } from '@/components/hotel/dropdown';
import type { DestinationSummary } from '@/types/hotel';

type HeroSearchBarProps = {
    destinations: DestinationSummary[];
    onSearch?: (destination: string) => void;
};

export function HeroSearchBar({ destinations, onSearch }: HeroSearchBarProps) {
    const today = formatLocalDate(new Date());
    const tomorrow = addDaysToDateString(today, 1);

    const [selectedDestination, setSelectedDestination] = useState('All');
    const [checkIn, setCheckIn] = useState(today);
    const [checkOut, setCheckOut] = useState(tomorrow);
    const [guests, setGuests] = useState('2');

    const nights = diffNights(checkIn, checkOut);

    const handleCheckInChange = (nextCheckIn: string) => {
        setCheckIn(nextCheckIn);
        // Ensure check-out is always at least 1 night after check-in
        if (checkOut <= nextCheckIn) {
            setCheckOut(addDaysToDateString(nextCheckIn, 1));
        }
    };

    const handleCheckOutChange = (nextCheckOut: string) => {
        if (nextCheckOut <= checkIn) {
            setCheckOut(addDaysToDateString(checkIn, 1));
            return;
        }
        setCheckOut(nextCheckOut);
    };

    const destinationOptions = [
        { value: 'All', label: 'All Cambodia Destinations' },
        ...destinations.map((d) => ({ value: d.name, label: d.name })),
    ];

    const guestOptions = [
        { value: '1', label: '1 Guest' },
        { value: '2', label: '2 Guests' },
        { value: '3', label: '3 Guests' },
        { value: '4', label: '4+ Guests' },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (onSearch) {
            onSearch(selectedDestination);
        }
        const suitesSection = document.getElementById('suites');
        suitesSection?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto w-full max-w-5xl rounded-xl border border-white/25 bg-white/95 px-2 py-1.5 shadow-2xl backdrop-blur-xl dark:border-stone-700/80 dark:bg-[#191714]/95"
        >
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_0.95fr_0.85fr] lg:items-stretch lg:gap-0 lg:divide-x lg:divide-stone-200 dark:lg:divide-stone-800">
                {/* Destination */}
                <div className="flex flex-col justify-center px-3.5 py-1">
                    <Dropdown
                        variant="hero"
                        label="Destination"
                        icon={<MapPin className="h-3 w-3" />}
                        options={destinationOptions}
                        value={selectedDestination}
                        onChange={(v) => setSelectedDestination(v)}
                        placeholder="All Cambodia Destinations"
                    />
                </div>

                {/* Check-in (equal width with Check-out) */}
                <div className="flex flex-col justify-center px-3.5 py-1">
                    <DatePickerInput
                        variant="hero"
                        label="Check-In"
                        icon={<Calendar className="h-3 w-3" />}
                        value={checkIn}
                        onChange={handleCheckInChange}
                        minDate={today}
                        highlightStart={checkIn}
                        highlightEnd={checkOut}
                        nights={nights}
                        placeholder="Select date"
                    />
                </div>

                {/* Check-out (equal width with Check-in) */}
                <div className="flex flex-col justify-center px-3.5 py-1">
                    <DatePickerInput
                        variant="hero"
                        label="Check-Out"
                        badge={nights > 0 ? `${nights}N` : undefined}
                        icon={<Calendar className="h-3 w-3" />}
                        value={checkOut}
                        onChange={handleCheckOutChange}
                        minDate={addDaysToDateString(checkIn, 1)}
                        highlightStart={checkIn}
                        highlightEnd={checkOut}
                        nights={nights}
                        placeholder="Select date"
                    />
                </div>

                {/* Guests */}
                <div className="flex flex-col justify-center px-3.5 py-1">
                    <Dropdown
                        variant="hero"
                        label="Guests"
                        icon={<Users className="h-3 w-3" />}
                        options={guestOptions}
                        value={guests}
                        onChange={(v) => setGuests(v)}
                        placeholder="Select guests"
                    />
                </div>

                {/* Submit CTA */}
                <div className="flex items-center px-1.5 py-1 sm:col-span-2 lg:col-span-1">
                    <button
                        type="submit"
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-stone-900 px-4 py-2.5 text-[11px] font-semibold tracking-wider text-white uppercase transition-all hover:bg-[#B5893D] dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                    >
                        <Search className="h-3.5 w-3.5" />
                        <span>Explore</span>
                    </button>
                </div>
            </div>
        </form>
    );
}
