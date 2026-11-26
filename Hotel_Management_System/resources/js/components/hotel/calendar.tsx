import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';

/* ─────────────────────────────────────────────────────────────
   Date Helpers (local-timezone safe — avoids UTC off-by-one)
───────────────────────────────────────────────────────────── */
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;
const MONTHS = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
] as const;

export function formatLocalDate(d: Date): string {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function parseLocalDate(s: string | undefined | null): Date | null {
    if (!s) return null;
    const d = new Date(`${s}T00:00:00`);
    return isNaN(d.getTime()) ? null : d;
}

export function addDaysToDateString(dateStr: string, days: number): string {
    const base = parseLocalDate(dateStr) ?? new Date();
    const next = new Date(
        base.getFullYear(),
        base.getMonth(),
        base.getDate() + days,
    );
    return formatLocalDate(next);
}

export function diffNights(startStr: string, endStr: string): number {
    const start = parseLocalDate(startStr);
    const end = parseLocalDate(endStr);
    if (!start || !end) return 0;
    const ms = end.getTime() - start.getTime();
    return Math.max(0, Math.round(ms / 86_400_000));
}

function startOfMonth(year: number, month: number) {
    return new Date(year, month, 1);
}

function daysInMonth(year: number, month: number) {
    return new Date(year, month + 1, 0).getDate();
}

function isSameDay(a: Date, b: Date) {
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

function isBeforeDay(a: Date, b: Date) {
    return (
        new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime() <
        new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime()
    );
}

function isInRange(day: Date, start: Date | null, end: Date | null) {
    if (!start || !end) return false;
    const t = day.getTime();
    return t > start.getTime() && t < end.getTime();
}

/* ─────────────────────────────────────────────────────────────
   Single-month grid
───────────────────────────────────────────────────────────── */
type MonthGridProps = {
    year: number;
    month: number;
    selected: Date | null;
    rangeStart: Date | null;
    rangeEnd: Date | null;
    hovered: Date | null;
    minDate: Date | null;
    maxDate: Date | null;
    onDayClick: (d: Date) => void;
    onDayHover: (d: Date) => void;
    slideClass?: string;
};

function MonthGrid({
    year,
    month,
    selected,
    rangeStart,
    rangeEnd,
    hovered,
    minDate,
    maxDate,
    onDayClick,
    onDayHover,
    slideClass,
}: MonthGridProps) {
    const firstDay = startOfMonth(year, month).getDay();
    const totalDays = daysInMonth(year, month);
    const today = new Date();

    const cells: (Date | null)[] = [
        ...Array(firstDay).fill(null),
        ...Array.from(
            { length: totalDays },
            (_, i) => new Date(year, month, i + 1),
        ),
    ];

    return (
        <div className={cn('select-none', slideClass)}>
            {/* Weekday headers */}
            <div className="mb-1 grid grid-cols-7 gap-0">
                {WEEKDAYS.map((wd) => (
                    <div
                        key={wd}
                        className="py-1 text-center text-[9.5px] font-semibold tracking-wider text-stone-400 uppercase dark:text-stone-500"
                    >
                        {wd}
                    </div>
                ))}
            </div>

            {/* Day cells */}
            <div className="grid grid-cols-7 gap-y-0.5">
                {cells.map((day, idx) => {
                    if (!day) {
                        return <div key={`empty-${idx}`} className="h-7" />;
                    }

                    const isToday = isSameDay(day, today);
                    const isSelected = selected
                        ? isSameDay(day, selected)
                        : false;
                    const isStart = rangeStart
                        ? isSameDay(day, rangeStart)
                        : false;
                    const isEnd = rangeEnd ? isSameDay(day, rangeEnd) : false;
                    const inRange = isInRange(day, rangeStart, rangeEnd);
                    const inHoverRange =
                        rangeStart && !rangeEnd && hovered
                            ? isInRange(day, rangeStart, hovered)
                            : false;
                    const isDisabled =
                        (minDate ? isBeforeDay(day, minDate) : false) ||
                        (maxDate ? isBeforeDay(maxDate, day) : false);

                    const isActive = isSelected || isStart || isEnd;
                    const isRangeEndpoint = (isStart || isEnd) && !isSelected;

                    return (
                        <div
                            key={formatLocalDate(day)}
                            className={cn(
                                'relative h-7 w-full',
                                (inRange || inHoverRange) &&
                                    'bg-[#B5893D]/12 dark:bg-[#D4AD63]/14',
                                isStart &&
                                    rangeEnd &&
                                    !isEnd &&
                                    'rounded-l-full bg-[#B5893D]/12 dark:bg-[#D4AD63]/14',
                                isEnd &&
                                    rangeStart &&
                                    !isStart &&
                                    'rounded-r-full bg-[#B5893D]/12 dark:bg-[#D4AD63]/14',
                            )}
                        >
                            <button
                                type="button"
                                disabled={isDisabled}
                                onClick={() => !isDisabled && onDayClick(day)}
                                onMouseEnter={() => onDayHover(day)}
                                className={cn(
                                    'absolute inset-0 mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium transition-all duration-150 outline-none',
                                    isDisabled &&
                                        'cursor-not-allowed text-stone-300 dark:text-stone-700',
                                    !isDisabled &&
                                        !isActive &&
                                        'cursor-pointer text-stone-800 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-800',
                                    isActive &&
                                        !isRangeEndpoint &&
                                        'cursor-pointer bg-[#B5893D] text-white shadow-sm shadow-[#B5893D]/30 dark:bg-[#D4AD63] dark:text-stone-950 dark:shadow-[#D4AD63]/30',
                                    isRangeEndpoint &&
                                        'cursor-pointer border border-[#B5893D] bg-[#B5893D]/20 text-[#916B29] dark:border-[#D4AD63] dark:bg-[#D4AD63]/20 dark:text-[#E6C580]',
                                    isToday &&
                                        !isActive &&
                                        'ring-1 ring-[#B5893D]/50 ring-offset-1 dark:ring-[#D4AD63]/50',
                                )}
                                aria-label={day.toLocaleDateString()}
                                aria-pressed={isActive}
                                aria-disabled={isDisabled}
                            >
                                {day.getDate()}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   Calendar (single or range picker)
───────────────────────────────────────────────────────────── */
export type CalendarMode = 'single' | 'range';

type SingleProps = {
    mode?: 'single';
    value?: string | null;
    onChange?: (value: string) => void;
    rangeStart?: string | null;
    rangeEnd?: string | null;
    onRangeChange?: never;
};

type RangeProps = {
    mode: 'range';
    value?: never;
    onChange?: never;
    rangeStart?: string | null;
    rangeEnd?: string | null;
    onRangeChange?: (start: string, end: string) => void;
};

type CalendarProps = (SingleProps | RangeProps) & {
    minDate?: string | null;
    maxDate?: string | null;
    nights?: number;
    className?: string;
};

export function Calendar({
    mode = 'single',
    value,
    onChange,
    rangeStart,
    rangeEnd,
    onRangeChange,
    minDate,
    maxDate,
    nights,
    className,
}: CalendarProps) {
    const today = new Date();
    const initialFocus =
        parseLocalDate(value) ?? parseLocalDate(rangeStart) ?? today;

    const [viewYear, setViewYear] = useState(initialFocus.getFullYear());
    const [viewMonth, setViewMonth] = useState(initialFocus.getMonth());
    const [slideClass, setSlideClass] = useState<string>('');
    const [hovered, setHovered] = useState<Date | null>(null);

    const [localRangeStart, setLocalRangeStart] = useState<Date | null>(null);
    const [pickingEnd, setPickingEnd] = useState(false);

    const selectedDate = parseLocalDate(value);
    const rangeStartDate =
        parseLocalDate(rangeStart ?? null) ?? localRangeStart;
    const rangeEndDate = parseLocalDate(rangeEnd ?? null);
    const minDateObj = parseLocalDate(minDate ?? null);
    const maxDateObj = parseLocalDate(maxDate ?? null);

    const navigate = useCallback((direction: 'prev' | 'next') => {
        setSlideClass(
            direction === 'next'
                ? 'animate-[calendar-slide-left_0.22s_ease_both]'
                : 'animate-[calendar-slide-right_0.22s_ease_both]',
        );
        setTimeout(() => setSlideClass(''), 250);
        if (direction === 'next') {
            setViewMonth((m) => {
                if (m === 11) {
                    setViewYear((y) => y + 1);
                    return 0;
                }
                return m + 1;
            });
        } else {
            setViewMonth((m) => {
                if (m === 0) {
                    setViewYear((y) => y - 1);
                    return 11;
                }
                return m - 1;
            });
        }
    }, []);

    const handleDayClick = useCallback(
        (day: Date) => {
            if (mode === 'single') {
                onChange?.(formatLocalDate(day));
                return;
            }
            if (!pickingEnd || !localRangeStart) {
                setLocalRangeStart(day);
                setPickingEnd(true);
                setHovered(null);
            } else {
                const start = isBeforeDay(day, localRangeStart)
                    ? day
                    : localRangeStart;
                const end = isBeforeDay(day, localRangeStart)
                    ? localRangeStart
                    : day;
                onRangeChange?.(formatLocalDate(start), formatLocalDate(end));
                setLocalRangeStart(null);
                setPickingEnd(false);
                setHovered(null);
            }
        },
        [mode, onChange, onRangeChange, pickingEnd, localRangeStart],
    );

    const handleDayHover = useCallback(
        (day: Date) => {
            if (mode === 'range' && pickingEnd) {
                setHovered(day);
            }
        },
        [mode, pickingEnd],
    );

    const goToToday = () => {
        setViewYear(today.getFullYear());
        setViewMonth(today.getMonth());
    };

    return (
        <div
            className={cn(
                'w-full overflow-hidden rounded-xl border border-stone-200/90 bg-white p-3 shadow-xl dark:border-stone-800 dark:bg-[#1C1A17]',
                className,
            )}
        >
            {/* Header */}
            <div className="mb-2.5 flex items-center justify-between gap-2">
                <button
                    type="button"
                    onClick={() => navigate('prev')}
                    aria-label="Previous month"
                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-stone-200 text-stone-600 transition-colors hover:border-stone-400 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                >
                    <ChevronLeft className="h-3.5 w-3.5" />
                </button>

                <span className="font-serif text-sm font-semibold text-stone-900 dark:text-white">
                    {MONTHS[viewMonth]} {viewYear}
                </span>

                <button
                    type="button"
                    onClick={() => navigate('next')}
                    aria-label="Next month"
                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-stone-200 text-stone-600 transition-colors hover:border-stone-400 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                >
                    <ChevronRight className="h-3.5 w-3.5" />
                </button>
            </div>

            <MonthGrid
                year={viewYear}
                month={viewMonth}
                selected={selectedDate}
                rangeStart={rangeStartDate}
                rangeEnd={rangeEndDate}
                hovered={hovered}
                minDate={minDateObj}
                maxDate={maxDateObj}
                onDayClick={handleDayClick}
                onDayHover={handleDayHover}
                slideClass={slideClass}
            />

            {/* Footer */}
            <div className="mt-2 flex items-center justify-between border-t border-stone-100 pt-2 dark:border-stone-800">
                <button
                    type="button"
                    onClick={goToToday}
                    className="cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#916B29] transition-colors hover:bg-[#B5893D]/10 dark:text-[#E6C580] dark:hover:bg-[#D4AD63]/10"
                >
                    Today
                </button>
                {nights !== undefined && nights > 0 && (
                    <span className="font-mono text-[10px] font-medium text-stone-500 dark:text-stone-400">
                        {nights} {nights === 1 ? 'night' : 'nights'}
                    </span>
                )}
                {mode === 'range' && pickingEnd && (
                    <span className="text-[10px] text-stone-400 dark:text-stone-500">
                        Select check-out date
                    </span>
                )}
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   DatePickerInput – inline trigger that opens Calendar in a
   portaled floating panel.
───────────────────────────────────────────────────────────── */
type DatePickerInputProps = {
    value?: string | null;
    onChange?: (value: string) => void;
    minDate?: string | null;
    highlightStart?: string | null;
    highlightEnd?: string | null;
    nights?: number;
    label?: string;
    badge?: string;
    icon?: React.ReactNode;
    variant?: 'default' | 'hero';
    placeholder?: string;
    className?: string;
};

type CalendarCoords = {
    top?: number;
    bottom?: number;
    left: number;
    direction: 'below' | 'above';
};

export function DatePickerInput({
    value,
    onChange,
    minDate,
    highlightStart,
    highlightEnd,
    nights,
    label,
    badge,
    icon,
    variant = 'default',
    placeholder = 'Pick a date',
    className,
}: DatePickerInputProps) {
    const [open, setOpen] = useState(false);
    const [coords, setCoords] = useState<CalendarCoords>({
        top: 0,
        left: 0,
        direction: 'below',
    });
    const ref = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);

    const updatePosition = useCallback(() => {
        const el = triggerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        const direction: 'below' | 'above' =
            spaceBelow < 280 && spaceAbove > spaceBelow ? 'above' : 'below';
        const panelWidth = 240; // w-60
        const clampedLeft = Math.max(
            12,
            Math.min(rect.left, window.innerWidth - panelWidth - 12),
        );

        setCoords({
            top: direction === 'below' ? rect.bottom + 6 : undefined,
            bottom:
                direction === 'above'
                    ? window.innerHeight - rect.top + 6
                    : undefined,
            left: clampedLeft,
            direction,
        });
    }, []);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            const target = e.target as Node;
            if (
                !ref.current?.contains(target) &&
                !panelRef.current?.contains(target)
            ) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    useEffect(() => {
        if (!open) return;
        const handler = () => updatePosition();
        window.addEventListener('scroll', handler, {
            passive: true,
            capture: true,
        });
        window.addEventListener('resize', handler, { passive: true });
        return () => {
            window.removeEventListener('scroll', handler, { capture: true });
            window.removeEventListener('resize', handler);
        };
    }, [open, updatePosition]);

    const handleToggle = () => {
        if (!open) updatePosition();
        setOpen((o) => !o);
    };

    const parsed = parseLocalDate(value);
    const formatted = parsed
        ? parsed.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
          })
        : null;

    const panelClass =
        coords.direction === 'above'
            ? 'animate-[dropdown-in-up_0.16s_cubic-bezier(0.16,1,0.3,1)_both]'
            : 'animate-dropdown-in';

    return (
        <div ref={ref} className={cn('relative', className)}>
            {label && (
                <label className="mb-0.5 flex items-center justify-between gap-1.5 text-[9.5px] font-semibold tracking-[0.16em] text-stone-500 uppercase dark:text-stone-400">
                    <span className="flex items-center gap-1.5">
                        {icon && (
                            <span className="text-[#B5893D] dark:text-[#D4AD63]">
                                {icon}
                            </span>
                        )}
                        {label}
                    </span>
                    {badge && (
                        <span className="font-mono text-[9px] font-medium text-[#916B29] dark:text-[#E6C580]">
                            {badge}
                        </span>
                    )}
                </label>
            )}

            <button
                ref={triggerRef}
                type="button"
                onClick={handleToggle}
                className={cn(
                    'flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-lg border transition-all duration-150 outline-none',
                    variant === 'default' &&
                        'border-stone-200 bg-white px-3 py-1.5 text-xs text-stone-900 hover:border-stone-400 focus-visible:border-[#B5893D] focus-visible:ring-2 focus-visible:ring-[#B5893D]/25 dark:border-stone-700 dark:bg-[#1C1A17] dark:text-stone-100',
                    variant === 'hero' &&
                        'border-transparent bg-transparent py-0.5 text-xs font-medium text-stone-900 dark:text-stone-100',
                    open &&
                        variant === 'default' &&
                        'border-[#B5893D] ring-2 ring-[#B5893D]/25 dark:border-[#D4AD63]',
                )}
            >
                <span
                    className={cn(
                        'font-mono text-xs',
                        !formatted && 'text-stone-400 dark:text-stone-500',
                    )}
                >
                    {formatted ?? placeholder}
                </span>
            </button>

            {open &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        ref={panelRef}
                        style={{
                            position: 'fixed',
                            top: coords.top,
                            bottom: coords.bottom,
                            left: coords.left,
                        }}
                        className={cn('z-40 w-60', panelClass)}
                    >
                        <Calendar
                            mode="single"
                            value={value}
                            rangeStart={highlightStart}
                            rangeEnd={highlightEnd}
                            nights={nights}
                            onChange={(v) => {
                                onChange?.(v);
                                setOpen(false);
                            }}
                            minDate={minDate}
                        />
                    </div>,
                    document.body,
                )}
        </div>
    );
}
