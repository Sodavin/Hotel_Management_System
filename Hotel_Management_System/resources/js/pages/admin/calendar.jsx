import { Head, router, usePage } from '@inertiajs/react';
import {
    BedDouble,
    CalendarDays,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Mail,
    MapPin,
    Phone,
    User,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { StatusBadge } from '@/components/admin/status-badge';
import { Calendar } from '@/components/hotel/calendar';
import { Dropdown } from '@/components/hotel/dropdown';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

const BOOKING_BAR_COLORS = {
    Confirmed:
        'border-sky-500/50 bg-sky-500/20 text-sky-900 dark:bg-sky-500/25 dark:text-sky-100',
    Pending:
        'border-amber-500/50 bg-amber-500/20 text-amber-950 dark:bg-amber-500/25 dark:text-amber-100',
    'Checked-In':
        'border-emerald-500/50 bg-emerald-500/20 text-emerald-950 dark:bg-emerald-500/25 dark:text-emerald-100',
    'Checked-Out':
        'border-stone-400/50 bg-stone-500/20 text-stone-800 dark:bg-stone-500/25 dark:text-stone-200',
    Cancelled:
        'border-rose-500/50 bg-rose-500/15 text-rose-900 line-through dark:bg-rose-500/20 dark:text-rose-200',
};

const BOOKING_STATUSES = [
    'Pending',
    'Confirmed',
    'Checked-In',
    'Checked-Out',
    'Cancelled',
];

function addDays(dateStr, offset) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + offset));
    return dt.toISOString().slice(0, 10);
}

function diffDays(aStr, bStr) {
    const [ay, am, ad] = aStr.split('-').map(Number);
    const [by, bm, bd] = bStr.split('-').map(Number);
    return Math.round(
        (Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000,
    );
}

function formatDayHeader(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const weekday = dt.toLocaleDateString('en-US', {
        weekday: 'short',
        timeZone: 'UTC',
    });
    const monthDay = dt.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
    });
    const isWeekend = dt.getUTCDay() === 0 || dt.getUTCDay() === 6;
    return { weekday, monthDay, isWeekend };
}

export default function AdminCalendar({
    rooms = [],
    bookings = [],
    destinations = [],
    filters,
}) {
    const { adminBranch = 'all' } = usePage().props;
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [calendarCoords, setCalendarCoords] = useState({ top: 0, left: 0 });
    const [isDraggingTimeline, setIsDraggingTimeline] = useState(false);
    const [roomTypeFilter, setRoomTypeFilter] = useState('all');
    const [onlyBooked, setOnlyBooked] = useState(false);
    const [expandedGroups, setExpandedGroups] = useState({});

    const dateBtnRef = useRef(null);
    const calendarPanelRef = useRef(null);
    const timelineScrollRef = useRef(null);
    const dragStateRef = useRef({
        active: false,
        startX: 0,
        startScrollLeft: 0,
        moved: false,
    });

    const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

    useEffect(() => {
        if (!calendarOpen) return;
        const handleOutside = (e) => {
            if (
                !dateBtnRef.current?.contains(e.target) &&
                !calendarPanelRef.current?.contains(e.target)
            ) {
                setCalendarOpen(false);
            }
        };
        document.addEventListener('mousedown', handleOutside);
        return () => document.removeEventListener('mousedown', handleOutside);
    }, [calendarOpen]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!dragStateRef.current.active || !timelineScrollRef.current) {
                return;
            }
            const dx = e.clientX - dragStateRef.current.startX;
            if (Math.abs(dx) > 3) {
                dragStateRef.current.moved = true;
            }
            timelineScrollRef.current.scrollLeft =
                dragStateRef.current.startScrollLeft - dx;
        };

        const handleMouseUp = () => {
            if (!dragStateRef.current.active) return;
            dragStateRef.current.active = false;
            setIsDraggingTimeline(false);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    const openCalendarPicker = () => {
        if (calendarOpen) {
            setCalendarOpen(false);
            return;
        }
        const rect = dateBtnRef.current?.getBoundingClientRect();
        if (rect) {
            setCalendarCoords({
                top: rect.bottom + 8,
                left: Math.max(
                    12,
                    Math.min(rect.left, window.innerWidth - 310),
                ),
            });
        }
        setCalendarOpen(true);
    };

    const handleTimelineMouseDown = (e) => {
        if (e.button !== 2 || !timelineScrollRef.current) return;
        e.preventDefault();
        dragStateRef.current = {
            active: true,
            startX: e.clientX,
            startScrollLeft: timelineScrollRef.current.scrollLeft,
            moved: false,
        };
        setIsDraggingTimeline(true);
    };

    const destinationOptions = useMemo(
        () => [
            { value: 'all', label: 'All Branches' },
            ...destinations.map((dest) => ({ value: dest, label: dest })),
        ],
        [destinations],
    );

    const categoryOptions = [
        { value: 'all', label: 'Rooms & Suites' },
        { value: 'room', label: 'Rooms Only' },
        { value: 'suite', label: 'Suites Only' },
    ];

    const daysList = useMemo(() => {
        return Array.from({ length: filters.days }, (_, idx) => {
            const iso = addDays(filters.start, idx);
            return { iso, ...formatDayHeader(iso) };
        });
    }, [filters.start, filters.days]);

    const bookingsByRoom = useMemo(() => {
        const map = new Map();
        for (const booking of bookings) {
            if (!map.has(booking.room_id)) {
                map.set(booking.room_id, []);
            }
            map.get(booking.room_id).push(booking);
        }
        return map;
    }, [bookings]);

    const roomTypeOptions = useMemo(() => {
        const types = Array.from(new Set(rooms.map((r) => r.room_type)));
        return [
            { value: 'all', label: 'All Types' },
            ...types.map((t) => ({ value: t, label: t })),
        ];
    }, [rooms]);

    const groupedTimeline = useMemo(() => {
        const filtered = rooms.filter((room) => {
            if (roomTypeFilter !== 'all' && room.room_type !== roomTypeFilter)
                return false;
            if (onlyBooked && (bookingsByRoom.get(room.id)?.length ?? 0) === 0)
                return false;
            return true;
        });

        const map = new Map();
        for (const room of filtered) {
            const key = `${room.destination}::${room.room_type}`;
            if (!map.has(key)) {
                map.set(key, {
                    key,
                    destination: room.destination,
                    room_type: room.room_type,
                    room_category: room.room_category,
                    rooms: [],
                });
            }
            map.get(key).rooms.push(room);
        }

        const groups = Array.from(map.values());
        for (const g of groups) {
            g.rooms.sort((a, b) =>
                a.room_number.localeCompare(b.room_number, undefined, {
                    numeric: true,
                }),
            );
            // Compute per-day availability count for this type group
            g.dailyAvail = daysList.map((day) => {
                let free = 0;
                for (const r of g.rooms) {
                    if (r.status === 'Maintenance') continue;
                    const rBookings = bookingsByRoom.get(r.id) ?? [];
                    const isOccupied = rBookings.some(
                        (b) =>
                            b.booking_status !== 'Cancelled' &&
                            b.check_in_date <= day.iso &&
                            b.check_out_date > day.iso,
                    );
                    if (!isOccupied) free += 1;
                }
                return free;
            });
        }
        return groups;
    }, [rooms, roomTypeFilter, onlyBooked, bookingsByRoom, daysList]);

    const toggleGroup = (key) => {
        setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const allExpanded =
        groupedTimeline.length > 0 &&
        groupedTimeline.every((g) => Boolean(expandedGroups[g.key]));

    const toggleAllGroups = () => {
        if (allExpanded) {
            setExpandedGroups({});
        } else {
            const next = {};
            groupedTimeline.forEach((g) => {
                next[g.key] = true;
            });
            setExpandedGroups(next);
        }
    };

    const navigateFilters = (overrides) => {
        router.get(
            '/admin/calendar',
            { ...filters, ...overrides },
            { preserveScroll: true, preserveState: true },
        );
    };

    const handleStatusChange = (bookingId, status) => {
        router.patch(
            `/admin/bookings/${bookingId}/status`,
            { booking_status: status },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setSelectedBooking((prev) =>
                        prev ? { ...prev, booking_status: status } : null,
                    );
                },
            },
        );
    };

    const colWidth = filters.days === 30 ? 52 : filters.days === 14 ? 76 : 112;

    return (
        <>
            <Head title="Room Timeline" />
            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                {/* Header & Controls */}
                <div className="flex flex-col gap-3 2xl:flex-row 2xl:items-end 2xl:justify-between">
                    <div>
                        <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            Reservations Schedule
                        </p>
                        <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                            Room Calendar &amp; Timeline
                        </h1>
                    </div>

                    {/* Toolbar — single compact row */}
                    <div className="flex flex-wrap items-center gap-1.5">
                        {/* Date Navigation + Custom Calendar Trigger */}
                        <div className="inline-flex h-8.5 items-center rounded-lg border border-stone-200 bg-white dark:border-stone-800 dark:bg-[#181613]">
                            <button
                                type="button"
                                onClick={() =>
                                    navigateFilters({
                                        start: addDays(
                                            filters.start,
                                            -Math.max(7, filters.days / 2),
                                        ),
                                    })
                                }
                                className="px-2 py-1.5 text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
                                aria-label="Previous period"
                            >
                                <ChevronLeft className="h-3.5 w-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    navigateFilters({
                                        start: addDays(todayStr, -2),
                                    })
                                }
                                className="border-x border-stone-200 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-stone-700 hover:bg-stone-50 dark:border-stone-800 dark:text-stone-200 dark:hover:bg-stone-800"
                            >
                                Today
                            </button>
                            <button
                                ref={dateBtnRef}
                                type="button"
                                onClick={openCalendarPicker}
                                className="inline-flex h-full items-center gap-1.5 border-r border-stone-200 px-2.5 text-xs font-semibold whitespace-nowrap text-stone-700 hover:bg-stone-50 dark:border-stone-800 dark:text-stone-200 dark:hover:bg-stone-800"
                            >
                                <CalendarDays className="h-3.5 w-3.5 text-[#B5893D]" />
                                {filters.start}
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    navigateFilters({
                                        start: addDays(
                                            filters.start,
                                            Math.max(7, filters.days / 2),
                                        ),
                                    })
                                }
                                className="px-2 py-1.5 text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
                                aria-label="Next period"
                            >
                                <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                        </div>

                        {/* Range Selector */}
                        <div className="inline-flex h-8.5 items-center rounded-lg border border-stone-200 bg-white p-0.5 dark:border-stone-800 dark:bg-[#181613]">
                            {[7, 14, 30].map((d) => (
                                <button
                                    key={d}
                                    type="button"
                                    onClick={() => navigateFilters({ days: d })}
                                    className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                                        filters.days === d
                                            ? 'bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                            : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                    }`}
                                >
                                    {d}d
                                </button>
                            ))}
                        </div>

                        {/* Destination / Branch Filter */}
                        <div className="w-36">
                            <Dropdown
                                value={
                                    adminBranch !== 'all'
                                        ? adminBranch
                                        : filters.destination
                                }
                                onChange={(val) =>
                                    router.post(
                                        '/admin/branch',
                                        { branch: val },
                                        { preserveScroll: true },
                                    )
                                }
                                options={destinationOptions}
                                icon={<MapPin className="h-3.5 w-3.5" />}
                                className="h-8.5"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="w-36">
                            <Dropdown
                                value={filters.category}
                                onChange={(val) =>
                                    navigateFilters({ category: val })
                                }
                                options={categoryOptions}
                                icon={<BedDouble className="h-3.5 w-3.5" />}
                                className="h-8.5"
                            />
                        </div>

                        {/* Room Type Filter */}
                        <div className="w-44">
                            <Dropdown
                                value={roomTypeFilter}
                                onChange={setRoomTypeFilter}
                                options={roomTypeOptions}
                                className="h-8.5"
                            />
                        </div>

                        {/* Custom Checkbox: Only Booked */}
                        <label className="inline-flex h-8.5 cursor-pointer items-center gap-2 rounded-lg border border-stone-200 bg-white px-2.5 text-xs whitespace-nowrap text-stone-700 select-none dark:border-stone-800 dark:bg-[#181613] dark:text-stone-300">
                            <Checkbox
                                checked={onlyBooked}
                                onCheckedChange={(checked) =>
                                    setOnlyBooked(Boolean(checked))
                                }
                                className="border-stone-300 data-[state=checked]:border-[#B5893D] data-[state=checked]:bg-[#B5893D] data-[state=checked]:text-white dark:border-stone-700 dark:data-[state=checked]:border-[#D4AD63] dark:data-[state=checked]:bg-[#D4AD63] dark:data-[state=checked]:text-stone-950"
                            />
                            Only booked
                        </label>

                        {/* Custom Checkbox: Show Cancelled */}
                        <label className="inline-flex h-8.5 cursor-pointer items-center gap-2 rounded-lg border border-stone-200 bg-white px-2.5 text-xs whitespace-nowrap text-stone-700 select-none dark:border-stone-800 dark:bg-[#181613] dark:text-stone-300">
                            <Checkbox
                                checked={Boolean(filters.show_cancelled)}
                                onCheckedChange={(checked) =>
                                    navigateFilters({
                                        show_cancelled: checked ? 1 : 0,
                                    })
                                }
                                className="border-stone-300 data-[state=checked]:border-[#B5893D] data-[state=checked]:bg-[#B5893D] data-[state=checked]:text-white dark:border-stone-700 dark:data-[state=checked]:border-[#D4AD63] dark:data-[state=checked]:bg-[#D4AD63] dark:data-[state=checked]:text-stone-950"
                            />
                            Show cancelled
                        </label>

                        {groupedTimeline.length > 0 && (
                            <button
                                type="button"
                                onClick={toggleAllGroups}
                                className="h-8.5 rounded-lg border border-stone-200 bg-white px-2.5 text-xs font-medium whitespace-nowrap text-stone-700 hover:bg-stone-50 dark:border-stone-800 dark:bg-[#181613] dark:text-stone-300 dark:hover:bg-stone-800"
                            >
                                {allExpanded ? 'Collapse All' : 'Expand All'}
                            </button>
                        )}
                    </div>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-stone-600 dark:text-stone-400">
                    <span className="font-medium">Status Legend:</span>
                    {BOOKING_STATUSES.map((st) => (
                        <StatusBadge key={st} value={st} />
                    ))}
                    <span className="ml-auto text-[11px] text-stone-500">
                        Right-click &amp; drag to pan · {rooms.length} rooms ·{' '}
                        {bookings.length} reservations in view
                    </span>
                </div>

                {/* Timeline Grid (right-click drag to pan horizontally) */}
                <div
                    ref={timelineScrollRef}
                    onMouseDown={handleTimelineMouseDown}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`overflow-x-auto rounded-2xl border border-stone-200 bg-white select-none dark:border-stone-800 dark:bg-[#181613] ${
                        isDraggingTimeline ? 'cursor-grabbing' : ''
                    }`}
                >
                    <div
                        style={{
                            minWidth: `${340 + daysList.length * colWidth}px`,
                        }}
                    >
                        {/* Timeline Header */}
                        <div className="flex border-b border-stone-200 bg-stone-50/90 dark:border-stone-800 dark:bg-[#141210]">
                            <div className="sticky left-0 z-20 w-[340px] shrink-0 border-r border-stone-200 bg-stone-50 px-4 py-3 text-xs font-semibold text-stone-700 dark:border-stone-800 dark:bg-[#141210] dark:text-stone-200">
                                Room / Suite
                            </div>
                            <div className="flex flex-1">
                                {daysList.map((day) => {
                                    const isToday = day.iso === todayStr;
                                    return (
                                        <div
                                            key={day.iso}
                                            style={{ width: `${colWidth}px` }}
                                            className={`shrink-0 border-r border-stone-200/70 px-1 py-2 text-center last:border-r-0 dark:border-stone-800/70 ${
                                                isToday
                                                    ? 'bg-[#B5893D]/15 text-[#916B29] dark:text-[#E6C580]'
                                                    : day.isWeekend
                                                      ? 'bg-stone-100/60 text-stone-500 dark:bg-stone-900/40 dark:text-stone-400'
                                                      : 'text-stone-600 dark:text-stone-400'
                                            }`}
                                        >
                                            <div className="text-[10px] font-semibold uppercase">
                                                {day.weekday}
                                            </div>
                                            <div className="mt-0.5 text-[11px] font-medium">
                                                {day.monthDay}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Grouped Type Summary Rows + Expandable Room Rows */}
                        {groupedTimeline.length === 0 ? (
                            <div className="py-12 text-center text-sm text-stone-400">
                                No rooms match the current filters.
                            </div>
                        ) : (
                            groupedTimeline.map((group) => {
                                const isOpen =
                                    Boolean(expandedGroups[group.key]) ||
                                    roomTypeFilter !== 'all' ||
                                    onlyBooked;
                                const total = group.rooms.length;

                                return (
                                    <div key={group.key}>
                                        {/* Type Summary Row (daily availability heatmap) */}
                                        <div className="flex border-b border-stone-200/80 bg-stone-50/75 dark:border-stone-800 dark:bg-[#141210]/80">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    toggleGroup(group.key)
                                                }
                                                className="sticky left-0 z-10 flex w-[340px] shrink-0 items-center justify-between gap-2 border-r border-stone-200 bg-stone-50 px-4 py-2 text-left transition-colors hover:bg-stone-100 dark:border-stone-800 dark:bg-[#141210] dark:hover:bg-stone-900"
                                            >
                                                <div className="flex min-w-0 items-center gap-2">
                                                    {isOpen ? (
                                                        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#B5893D]" />
                                                    ) : (
                                                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                                                    )}
                                                    <span className="truncate text-xs font-semibold text-stone-900 dark:text-white">
                                                        {group.room_type}
                                                    </span>
                                                    {adminBranch === 'all' && (
                                                        <span className="shrink-0 text-[10px] text-stone-500">
                                                            ·{' '}
                                                            {group.destination}
                                                        </span>
                                                    )}
                                                </div>
                                                <span className="shrink-0 rounded bg-stone-200/70 px-1.5 py-0.5 font-mono text-[10px] font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                                                    {total} units
                                                </span>
                                            </button>

                                            <div className="flex flex-1">
                                                {daysList.map((day, idx) => {
                                                    const free =
                                                        group.dailyAvail[idx];
                                                    const isFull = free === 0;
                                                    const isPartial =
                                                        free > 0 &&
                                                        free < total;
                                                    return (
                                                        <div
                                                            key={day.iso}
                                                            style={{
                                                                width: `${colWidth}px`,
                                                            }}
                                                            className={`flex h-9 shrink-0 items-center justify-center border-r border-stone-200/60 font-mono text-[10px] font-semibold last:border-r-0 dark:border-stone-800/60 ${
                                                                isFull
                                                                    ? 'bg-rose-500/15 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                                                                    : isPartial
                                                                      ? 'bg-amber-500/15 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                                      : 'text-emerald-700 dark:text-emerald-400'
                                                            }`}
                                                            title={`${free} of ${total} ${group.room_type} available on ${day.iso}`}
                                                        >
                                                            {free}/{total}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* Expanded Individual Room Rows */}
                                        {isOpen &&
                                            group.rooms.map((room) => {
                                                const roomBookings =
                                                    bookingsByRoom.get(
                                                        room.id,
                                                    ) ?? [];

                                                return (
                                                    <div
                                                        key={room.id}
                                                        className="flex border-b border-stone-100 last:border-b-0 dark:border-stone-800/70"
                                                    >
                                                        {/* Sticky Room Info */}
                                                        <div className="sticky left-0 z-10 flex w-[340px] shrink-0 items-center justify-between gap-2 border-r border-stone-200 bg-white px-4 py-2 pl-9 dark:border-stone-800 dark:bg-[#181613]">
                                                            <div className="min-w-0">
                                                                <div className="flex items-center gap-1.5 whitespace-nowrap">
                                                                    <span className="shrink-0 font-mono text-[11px] font-semibold text-[#B5893D] dark:text-[#E6C580]">
                                                                        {
                                                                            room.room_number
                                                                        }
                                                                    </span>
                                                                    <span className="truncate text-xs font-medium text-stone-800 dark:text-stone-200">
                                                                        {
                                                                            room.room_name
                                                                        }
                                                                    </span>
                                                                </div>
                                                                <div className="truncate text-[10px] text-stone-500 dark:text-stone-400">
                                                                    $
                                                                    {room.price_per_night.toFixed(
                                                                        0,
                                                                    )}
                                                                    /nt
                                                                </div>
                                                            </div>
                                                            {room.status ===
                                                                'Maintenance' && (
                                                                <StatusBadge value="Maintenance" />
                                                            )}
                                                        </div>

                                                        {/* Day Cells & Booking Bars */}
                                                        <div className="relative flex flex-1">
                                                            {daysList.map(
                                                                (day) => {
                                                                    const isToday =
                                                                        day.iso ===
                                                                        todayStr;
                                                                    return (
                                                                        <div
                                                                            key={
                                                                                day.iso
                                                                            }
                                                                            style={{
                                                                                width: `${colWidth}px`,
                                                                            }}
                                                                            className={`h-11 shrink-0 border-r border-stone-100 last:border-r-0 dark:border-stone-800/60 ${
                                                                                isToday
                                                                                    ? 'bg-[#B5893D]/5'
                                                                                    : day.isWeekend
                                                                                      ? 'bg-stone-50/70 dark:bg-stone-900/20'
                                                                                      : ''
                                                                            }`}
                                                                        />
                                                                    );
                                                                },
                                                            )}

                                                            {/* Overlaid Booking Bars */}
                                                            {roomBookings.map(
                                                                (booking) => {
                                                                    const startOffset =
                                                                        diffDays(
                                                                            filters.start,
                                                                            booking.check_in_date,
                                                                        );
                                                                    const endOffset =
                                                                        diffDays(
                                                                            filters.start,
                                                                            booking.check_out_date,
                                                                        );
                                                                    const clampedStart =
                                                                        Math.max(
                                                                            0,
                                                                            startOffset,
                                                                        );
                                                                    const clampedEnd =
                                                                        Math.min(
                                                                            filters.days,
                                                                            endOffset,
                                                                        );
                                                                    const span =
                                                                        clampedEnd -
                                                                        clampedStart;

                                                                    if (
                                                                        span <=
                                                                        0
                                                                    )
                                                                        return null;

                                                                    const leftPx =
                                                                        clampedStart *
                                                                            colWidth +
                                                                        3;
                                                                    const widthPx =
                                                                        span *
                                                                            colWidth -
                                                                        6;
                                                                    const barColor =
                                                                        BOOKING_BAR_COLORS[
                                                                            booking
                                                                                .booking_status
                                                                        ] ??
                                                                        BOOKING_BAR_COLORS.Confirmed;

                                                                    return (
                                                                        <button
                                                                            key={
                                                                                booking.id
                                                                            }
                                                                            type="button"
                                                                            onClick={() =>
                                                                                setSelectedBooking(
                                                                                    booking,
                                                                                )
                                                                            }
                                                                            style={{
                                                                                left: `${leftPx}px`,
                                                                                width: `${Math.max(widthPx, 28)}px`,
                                                                            }}
                                                                            title={`${booking.guest_name} (${booking.booking_ref}): ${booking.check_in_date} → ${booking.check_out_date}`}
                                                                            className={`absolute top-1.5 bottom-1.5 flex items-center gap-1.5 overflow-hidden rounded-lg border px-2 text-left text-[11px] font-medium shadow-xs transition-transform hover:z-10 hover:scale-[1.01] ${barColor}`}
                                                                        >
                                                                            <span className="truncate font-semibold">
                                                                                {
                                                                                    booking.guest_name
                                                                                }
                                                                            </span>
                                                                            {widthPx >
                                                                                120 && (
                                                                                <span className="shrink-0 font-mono text-[10px] opacity-75">
                                                                                    {
                                                                                        booking.booking_ref
                                                                                    }
                                                                                </span>
                                                                            )}
                                                                        </button>
                                                                    );
                                                                },
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>

            {/* Custom Calendar Picker Popover */}
            {calendarOpen &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        ref={calendarPanelRef}
                        style={{
                            position: 'fixed',
                            top: calendarCoords.top,
                            left: calendarCoords.left,
                        }}
                        className="z-[60] rounded-2xl border border-stone-200 bg-white p-3 shadow-2xl shadow-black/20 dark:border-stone-800 dark:bg-[#181613]"
                    >
                        <Calendar
                            mode="single"
                            value={filters.start}
                            onChange={(dateStr) => {
                                setCalendarOpen(false);
                                navigateFilters({ start: dateStr });
                            }}
                        />
                        <div className="mt-2 flex items-center justify-between border-t border-stone-200 pt-2 dark:border-stone-800">
                            <button
                                type="button"
                                onClick={() => {
                                    setCalendarOpen(false);
                                    navigateFilters({
                                        start: addDays(todayStr, -2),
                                    });
                                }}
                                className="text-xs font-semibold text-[#B5893D] hover:underline dark:text-[#E6C580]"
                            >
                                Jump to Today
                            </button>
                            <button
                                type="button"
                                onClick={() => setCalendarOpen(false)}
                                className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-white"
                            >
                                Close
                            </button>
                        </div>
                    </div>,
                    document.body,
                )}

            {/* Booking Detail Modal */}
            <Dialog
                open={Boolean(selectedBooking)}
                onOpenChange={(open) => !open && setSelectedBooking(null)}
            >
                <DialogContent className="sm:max-w-md">
                    {selectedBooking && (
                        <>
                            <DialogHeader>
                                <div className="flex items-center justify-between pr-6">
                                    <DialogTitle className="font-serif text-xl">
                                        {selectedBooking.booking_ref}
                                    </DialogTitle>
                                    <StatusBadge
                                        value={selectedBooking.booking_status}
                                    />
                                </div>
                            </DialogHeader>

                            <div className="space-y-4 text-sm">
                                <div className="rounded-xl border border-stone-200 p-3.5 dark:border-stone-800">
                                    <div className="flex items-center gap-2 font-medium text-stone-900 dark:text-white">
                                        <User className="h-4 w-4 text-[#B5893D]" />
                                        {selectedBooking.guest_name}
                                    </div>
                                    <div className="mt-1.5 flex items-center gap-2 text-xs text-stone-500">
                                        <Mail className="h-3.5 w-3.5" />
                                        {selectedBooking.guest_email}
                                    </div>
                                    {selectedBooking.guest_phone && (
                                        <div className="mt-1 flex items-center gap-2 text-xs text-stone-500">
                                            <Phone className="h-3.5 w-3.5" />
                                            {selectedBooking.guest_phone}
                                        </div>
                                    )}
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-xs">
                                    <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                                        <div className="text-stone-500">
                                            Check-in → Check-out
                                        </div>
                                        <div className="mt-1 font-medium text-stone-900 dark:text-white">
                                            {selectedBooking.check_in_date} →{' '}
                                            {selectedBooking.check_out_date}
                                        </div>
                                        <div className="mt-0.5 text-stone-500">
                                            {selectedBooking.total_nights}{' '}
                                            nights ·{' '}
                                            {selectedBooking.adults_count}{' '}
                                            adults
                                            {selectedBooking.children_count > 0
                                                ? `, ${selectedBooking.children_count} children`
                                                : ''}
                                        </div>
                                    </div>
                                    <div className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                                        <div className="text-stone-500">
                                            Total &amp; Payment
                                        </div>
                                        <div className="mt-1 font-mono text-base font-semibold text-stone-900 dark:text-white">
                                            $
                                            {selectedBooking.total_amount.toFixed(
                                                2,
                                            )}
                                        </div>
                                        <div className="mt-1">
                                            <StatusBadge
                                                value={
                                                    selectedBooking.payment_status
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>

                                {selectedBooking.special_requests && (
                                    <div className="rounded-xl border border-stone-200 p-3 text-xs dark:border-stone-800">
                                        <div className="font-medium text-stone-500">
                                            Special Requests
                                        </div>
                                        <p className="mt-1 text-stone-700 dark:text-stone-300">
                                            {selectedBooking.special_requests}
                                        </p>
                                    </div>
                                )}

                                <div>
                                    <div className="mb-2 text-xs font-medium text-stone-500">
                                        Update Booking Status
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {BOOKING_STATUSES.map((st) => (
                                            <button
                                                key={st}
                                                type="button"
                                                disabled={
                                                    selectedBooking.booking_status ===
                                                    st
                                                }
                                                onClick={() =>
                                                    handleStatusChange(
                                                        selectedBooking.id,
                                                        st,
                                                    )
                                                }
                                                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                                                    selectedBooking.booking_status ===
                                                    st
                                                        ? 'border-[#B5893D] bg-[#B5893D]/15 text-[#916B29] dark:text-[#E6C580]'
                                                        : 'border-stone-200 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                                                }`}
                                            >
                                                {st}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-end pt-1">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedBooking(null)}
                                        className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                        Close
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminCalendar.layout = {
    breadcrumbs: [
        { title: 'Admin Overview', href: '/admin' },
        { title: 'Room Calendar', href: '/admin/calendar' },
    ],
};
