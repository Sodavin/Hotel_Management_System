import { Check, ChevronDown } from 'lucide-react';
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useId,
    useRef,
    useState,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';

/* ─────────────────────────────────────────────────────────────
   Types
───────────────────────────────────────────────────────────── */
export type DropdownOption = {
    value: string;
    label: string;
    description?: string;
    icon?: React.ReactNode;
    disabled?: boolean;
};

type DropdownContextValue = {
    isOpen: boolean;
    selected: DropdownOption | undefined;
    highlightedIndex: number;
    options: DropdownOption[];
    selectOption: (option: DropdownOption) => void;
    setHighlightedIndex: (i: number) => void;
    close: () => void;
    id: string;
};

const DropdownContext = createContext<DropdownContextValue | null>(null);

function useDropdown() {
    const ctx = useContext(DropdownContext);
    if (!ctx) throw new Error('Dropdown subcomponent used outside <Dropdown>');
    return ctx;
}

/* ─────────────────────────────────────────────────────────────
   Root
───────────────────────────────────────────────────────────── */
type DropdownProps = {
    value?: string;
    onChange?: (value: string, option: DropdownOption) => void;
    options: DropdownOption[];
    placeholder?: string;
    label?: string;
    icon?: React.ReactNode;
    variant?: 'default' | 'hero' | 'minimal';
    className?: string;
    disabled?: boolean;
};

type PanelCoords = {
    top?: number;
    bottom?: number;
    left: number;
    width: number;
    direction: 'below' | 'above';
};

export function Dropdown({
    value,
    onChange,
    options,
    placeholder = 'Select…',
    label,
    icon,
    variant = 'default',
    className,
    disabled = false,
}: DropdownProps) {
    const id = useId();
    const [isOpen, setIsOpen] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [coords, setCoords] = useState<PanelCoords>({
        top: 0,
        left: 0,
        width: 180,
        direction: 'below',
    });
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    const selected = options.find((o) => o.value === value);

    const close = useCallback(() => {
        setIsOpen(false);
        setHighlightedIndex(-1);
    }, []);

    /** Measure trigger position in viewport and decide above/below */
    const updatePosition = useCallback(() => {
        const el = triggerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        const direction: 'below' | 'above' =
            spaceBelow < 230 && spaceAbove > spaceBelow ? 'above' : 'below';
        const minW = Math.max(rect.width, 160);
        const clampedLeft = Math.max(
            12,
            Math.min(rect.left, window.innerWidth - minW - 12),
        );

        setCoords({
            top: direction === 'below' ? rect.bottom + 6 : undefined,
            bottom:
                direction === 'above'
                    ? window.innerHeight - rect.top + 6
                    : undefined,
            left: clampedLeft,
            width: minW,
            direction,
        });
    }, []);

    const open = () => {
        if (disabled) return;
        updatePosition();
        setIsOpen(true);
        const idx = options.findIndex((o) => o.value === value);
        setHighlightedIndex(idx >= 0 ? idx : 0);
    };

    const selectOption = useCallback(
        (option: DropdownOption) => {
            if (option.disabled) return;
            onChange?.(option.value, option);
            close();
        },
        [onChange, close],
    );

    /* Close on outside click (check both trigger container and portaled panel) */
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            const target = e.target as Node;
            if (
                !containerRef.current?.contains(target) &&
                !panelRef.current?.contains(target)
            ) {
                close();
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [close]);

    /* Recompute position on scroll / resize while open */
    useEffect(() => {
        if (!isOpen) return;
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
    }, [isOpen, updatePosition]);

    /* Keyboard navigation */
    const onKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
                e.preventDefault();
                open();
            }
            return;
        }
        const enabledOptions = options.filter((o) => !o.disabled);
        switch (e.key) {
            case 'ArrowDown': {
                e.preventDefault();
                const next = enabledOptions.findIndex(
                    (_, i) => i > highlightedIndex,
                );
                if (next >= 0) setHighlightedIndex(next);
                break;
            }
            case 'ArrowUp': {
                e.preventDefault();
                const all = enabledOptions;
                const prevIdx = [...all]
                    .reverse()
                    .findIndex((_, i) => all.length - 1 - i < highlightedIndex);
                if (prevIdx >= 0) setHighlightedIndex(all.length - 1 - prevIdx);
                break;
            }
            case 'Enter':
            case ' ':
                e.preventDefault();
                if (highlightedIndex >= 0 && options[highlightedIndex]) {
                    selectOption(options[highlightedIndex]);
                }
                break;
            case 'Escape':
            case 'Tab':
                close();
                break;
        }
    };

    /* Scroll highlighted item into view */
    useEffect(() => {
        if (!isOpen || highlightedIndex < 0) return;
        const item = listRef.current?.children[highlightedIndex] as
            | HTMLElement
            | undefined;
        item?.scrollIntoView({ block: 'nearest' });
    }, [highlightedIndex, isOpen]);

    const triggerClass = cn(
        'group relative flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-lg border transition-all duration-150 outline-none select-none',
        variant === 'hero' &&
            'border-transparent bg-transparent py-0.5 text-xs font-medium text-stone-900 dark:text-stone-100',
        variant === 'default' &&
            'border-stone-200 bg-white px-3 py-1.5 text-xs text-stone-900 hover:border-stone-400 focus-visible:border-[#B5893D] focus-visible:ring-2 focus-visible:ring-[#B5893D]/25 dark:border-stone-700 dark:bg-[#1C1A17] dark:text-stone-100 dark:hover:border-stone-500 dark:focus-visible:border-[#D4AD63]',
        variant === 'minimal' &&
            'border-transparent bg-transparent px-0 py-1 text-xs text-stone-700 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white',
        disabled && 'pointer-events-none opacity-50',
        isOpen &&
            variant === 'default' &&
            'border-[#B5893D] ring-2 ring-[#B5893D]/25 dark:border-[#D4AD63]',
        className,
    );

    const panelAnimClass =
        coords.direction === 'above'
            ? 'animate-[dropdown-in-up_0.16s_cubic-bezier(0.16,1,0.3,1)_both]'
            : 'animate-dropdown-in';

    return (
        <DropdownContext.Provider
            value={{
                isOpen,
                selected,
                highlightedIndex,
                options,
                selectOption,
                setHighlightedIndex,
                close,
                id,
            }}
        >
            <div ref={containerRef} className="relative">
                {label && (
                    <label
                        htmlFor={id}
                        className="mb-0.5 flex items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.16em] text-stone-500 uppercase dark:text-stone-400"
                    >
                        {icon && (
                            <span className="text-[#B5893D] dark:text-[#D4AD63]">
                                {icon}
                            </span>
                        )}
                        {label}
                    </label>
                )}

                <button
                    ref={triggerRef}
                    id={id}
                    type="button"
                    role="combobox"
                    aria-haspopup="listbox"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-listbox`}
                    onClick={() => (isOpen ? close() : open())}
                    onKeyDown={onKeyDown}
                    disabled={disabled}
                    className={triggerClass}
                >
                    <span className="flex min-w-0 items-center gap-1.5 truncate">
                        {selected?.icon && (
                            <span className="shrink-0 text-[#B5893D] dark:text-[#D4AD63]">
                                {selected.icon}
                            </span>
                        )}
                        <span
                            className={cn(
                                'truncate',
                                !selected &&
                                    'text-stone-400 dark:text-stone-500',
                            )}
                        >
                            {selected?.label ?? placeholder}
                        </span>
                    </span>
                    <ChevronDown
                        className={cn(
                            'h-3.5 w-3.5 shrink-0 text-stone-400 transition-transform duration-150 dark:text-stone-500',
                            isOpen &&
                                'rotate-180 text-[#B5893D] dark:text-[#D4AD63]',
                        )}
                    />
                </button>

                {isOpen &&
                    typeof document !== 'undefined' &&
                    createPortal(
                        <div
                            ref={panelRef}
                            style={{
                                position: 'fixed',
                                top: coords.top,
                                bottom: coords.bottom,
                                left: coords.left,
                                minWidth: coords.width,
                            }}
                            className={cn(
                                'z-40 overflow-hidden rounded-lg border border-stone-200/90 bg-white shadow-xl shadow-black/10 dark:border-stone-800 dark:bg-[#1C1A17] dark:shadow-black/40',
                                panelAnimClass,
                            )}
                        >
                            <ul
                                ref={listRef}
                                id={`${id}-listbox`}
                                role="listbox"
                                aria-label={label}
                                className="max-h-52 overflow-y-auto py-1 focus:outline-none"
                            >
                                {options.map((option, idx) => (
                                    <li
                                        key={option.value}
                                        role="option"
                                        aria-selected={
                                            option.value === selected?.value
                                        }
                                        aria-disabled={option.disabled}
                                        onMouseEnter={() =>
                                            setHighlightedIndex(idx)
                                        }
                                        onClick={() => selectOption(option)}
                                        className={cn(
                                            'flex cursor-pointer items-center gap-2 px-3 py-1.5 text-xs transition-colors duration-100 select-none',
                                            option.disabled &&
                                                'pointer-events-none opacity-40',
                                            idx === highlightedIndex &&
                                                'bg-stone-100 dark:bg-stone-800/60',
                                            option.value === selected?.value &&
                                                'text-[#916B29] dark:text-[#E6C580]',
                                            idx !== highlightedIndex &&
                                                option.value !==
                                                    selected?.value &&
                                                'text-stone-800 dark:text-stone-200',
                                        )}
                                    >
                                        {option.icon && (
                                            <span className="shrink-0 text-[#B5893D] dark:text-[#D4AD63]">
                                                {option.icon}
                                            </span>
                                        )}
                                        <span className="flex flex-1 flex-col">
                                            <span className="font-medium">
                                                {option.label}
                                            </span>
                                            {option.description && (
                                                <span className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                                                    {option.description}
                                                </span>
                                            )}
                                        </span>
                                        {option.value === selected?.value && (
                                            <Check className="h-3.5 w-3.5 shrink-0 text-[#B5893D] dark:text-[#D4AD63]" />
                                        )}
                                    </li>
                                ))}
                                {options.length === 0 && (
                                    <li className="px-3 py-4 text-center text-xs text-stone-400 dark:text-stone-500">
                                        No options available
                                    </li>
                                )}
                            </ul>
                        </div>,
                        document.body,
                    )}
            </div>
        </DropdownContext.Provider>
    );
}

export { useDropdown };
