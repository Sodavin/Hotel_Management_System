import { Head, router, useForm, usePage } from '@inertiajs/react';
import {
    BedDouble,
    ChevronDown,
    ChevronRight,
    ImageIcon,
    Layers,
    Link as LinkIcon,
    List,
    MapPin,
    Pencil,
    Plus,
    Search,
    Sparkles,
    Trash2,
    Upload,
    X,
} from 'lucide-react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { Dropdown } from '@/components/hotel/dropdown';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

/* ------------------------------------------------------------------ */
/* Room type presets & numbering                                         */
/* ------------------------------------------------------------------ */
const DEST_PREFIX = {
    'Phnom Penh': 'PP',
    'Siem Reap': 'SR',
    Sihanoukville: 'SHV',
    Kampot: 'KPT',
    Battambang: 'BTB',
    Kep: 'KEP',
};

const ROOM_TYPE_PRESETS = {
    'Deluxe Room': {
        series: 1,
        category: 'room',
        price: 115,
        size: 32,
        adults: 2,
        children: 1,
        amenities:
            'WiFi, AC, Courtyard View, Smart TV, Rainfall Shower, Workspace',
        desc: 'A refined 32 sqm retreat offering modern comforts with refined interiors, a plush king bed, and a sleek rainfall shower — ideal for couples seeking restful, elegant comfort.',
    },
    'Premium Room': {
        series: 2,
        category: 'room',
        price: 145,
        size: 38,
        adults: 2,
        children: 0,
        amenities:
            'WiFi, AC, Scenic View, Smart TV, Rainfall Shower, Minibar, Workspace',
        desc: 'A spacious 38 sqm room featuring bespoke linen, scenic views, and an elegant marble bathroom with rainfall shower.',
    },
    'Premium Balcony Room': {
        series: 3,
        category: 'room',
        price: 175,
        size: 40,
        adults: 2,
        children: 1,
        amenities:
            'WiFi, AC, French Balcony, Scenic View, Smart TV, Rainfall Shower, Minibar',
        desc: 'Step onto your own French balcony and soak in scenic views. This 40 sqm room pairs refined interiors with fresh open-air living.',
    },
    'Grand Premium Room': {
        series: 4,
        category: 'room',
        price: 195,
        size: 48,
        adults: 2,
        children: 1,
        amenities:
            'WiFi, AC, Corner Views, Sofa Lounge, Smart TV, Rainfall Shower, Minibar, Espresso',
        desc: 'Our most expansive room category at 48 sqm — a generous corner layout with a plush sofa lounge, espresso station, and premium amenities.',
    },
    'Junior Suite': {
        series: 5,
        category: 'suite',
        price: 195,
        size: 53,
        adults: 2,
        children: 1,
        amenities:
            'WiFi, AC, Open-Plan Living, King Bed, Smart TV, Marble Bathroom, Minibar',
        desc: 'An open-plan 53 sqm suite with a king bed, generous seating area, and a marble bathroom for an effortless suite experience.',
    },
    'Junior Twin Suite': {
        series: 6,
        category: 'suite',
        price: 195,
        size: 53,
        adults: 2,
        children: 1,
        amenities:
            'WiFi, AC, Twin Beds, Open-Plan Living, Smart TV, Marble Bathroom, Minibar',
        desc: 'Identical in size and elegance to the Junior Suite across 53 sqm, configured with twin beds for two guests sharing.',
    },
    'Junior Balcony Suite': {
        series: 7,
        category: 'suite',
        price: 225,
        size: 53,
        adults: 2,
        children: 1,
        amenities:
            'WiFi, AC, French Balcony, King Bed, Open-Plan Living, Smart TV, Marble Bathroom, Minibar',
        desc: 'The Junior Suite elevated — a private French balcony frames sweeping views across your 53 sqm haven.',
    },
    'One Bedroom Suite': {
        series: 8,
        category: 'suite',
        price: 255,
        size: 53,
        adults: 2,
        children: 1,
        amenities:
            'WiFi, AC, Separate Living Room, King Bed, Direct Beach Access, Smart TV, Marble Bathroom, Minibar',
        desc: 'A distinct bedroom and separate living room across 53 sqm of refined elegance, complete with marble bathroom and curated minibar.',
    },
    'One Bedroom Courtyard Suite': {
        series: 9,
        category: 'suite',
        price: 275,
        size: 55,
        adults: 2,
        children: 1,
        amenities:
            'WiFi, AC, Courtyard Garden View, Separate Living Room, King Bed, Temple Shuttles, Smart TV, Marble Bathroom, Minibar',
        desc: 'A tranquil 55 sqm suite wrapping around a lush private tropical courtyard with a separate living room and curated local experiences.',
    },
    'Premium One Bedroom Suite': {
        series: 10,
        category: 'suite',
        price: 340,
        size: 60,
        adults: 2,
        children: 2,
        amenities:
            'WiFi, AC, River View, Separate Living Room, King Bed, Plunge Pool, Smart TV, Marble Bathroom, Butler Service',
        desc: 'A 60 sqm premium suite overlooking serene vistas with dedicated butler service, a separate living room, and a plunge pool terrace.',
    },
    'Anantara Suite': {
        series: 11,
        category: 'suite',
        price: 420,
        size: 68,
        adults: 3,
        children: 2,
        amenities:
            'WiFi, AC, Grand Living Room, River View, King Bed, Plunge Pool, Smart TV, Marble Bathroom, Butler Service, Minibar',
        desc: 'A grand 68 sqm signature suite with an expansive separate living room, panoramic views, plunge pool, and bespoke concierge service.',
    },
    'Presidential Suite': {
        series: 12,
        category: 'suite',
        price: 560,
        size: 120,
        adults: 4,
        children: 2,
        amenities:
            'WiFi, AC, 7 Balconies, Grand Piano, Private Dining, Butler Service, Plunge Pool, Cinema Room, Espresso Bar',
        desc: 'An opulent 120 sqm landmark residence with multiple private balconies, private dining, cinema room, and bespoke butler service.',
    },
    'Two Bedroom Presidential Suite': {
        series: 13,
        category: 'suite',
        price: 680,
        size: 160,
        adults: 4,
        children: 2,
        amenities:
            'WiFi, AC, Two Master Bedrooms, Infinity Pool, Sunset Deck, Butler Service, Private Cinema, Espresso Bar',
        desc: 'Our grandest 160 sqm residence featuring two master bedrooms, a private infinity pool, sunset deck, and dedicated 24/7 butler service.',
    },
};

const ALL_ROOM_TYPE_OPTIONS = Object.keys(ROOM_TYPE_PRESETS).map((k) => ({
    value: k,
    label: k,
}));

/* ------------------------------------------------------------------ */
/* Helpers                                                              */
/* ------------------------------------------------------------------ */
function getDestPrefix(destination) {
    if (DEST_PREFIX[destination]) return DEST_PREFIX[destination];
    return (destination || 'RM')
        .replace(/[^a-zA-Z]/g, '')
        .slice(0, 3)
        .toUpperCase();
}

function suggestRoomNumber(
    destination,
    roomType,
    existingNumbers,
    ignoreNumber = null,
) {
    const prefix = getDestPrefix(destination);
    const series = ROOM_TYPE_PRESETS[roomType]?.series ?? 1;
    const taken = new Set(
        (existingNumbers || []).filter((n) => n && n !== ignoreNumber),
    );
    let candidate = series * 100 + 1;
    while (taken.has(`${prefix}-${candidate}`)) {
        candidate += 1;
    }
    return `${prefix}-${candidate}`;
}

/* ------------------------------------------------------------------ */
/* Input style helpers                                                   */
/* ------------------------------------------------------------------ */
const inputCls =
    'h-9 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs text-stone-900 outline-none transition-colors focus:border-[#B5893D] dark:border-stone-700 dark:bg-[#141210] dark:text-stone-100 dark:focus:border-[#D4AD63]';

const EMPTY_FORM = {
    room_number: '',
    room_name: '',
    room_type: 'Deluxe Room',
    room_category: 'room',
    destination: 'Phnom Penh',
    price_per_night: '115',
    max_adults: '2',
    max_children: '1',
    size_sqm: '32',
    amenities: 'WiFi, AC, Smart TV, Rainfall Shower, Workspace, Minibar',
    image_path: '',
    status: 'Available',
    description:
        'A well-appointed 32 sqm Deluxe Room offering modern comforts with refined interiors, a plush king bed, and a sleek rainfall shower — your ideal urban retreat.',
    is_featured: false,
};

/* ------------------------------------------------------------------ */
/* Page Component                                                        */
/* ------------------------------------------------------------------ */
export default function AdminRooms({
    rooms = [],
    destinations = [],
    existingRoomNumbers = [],
    filters,
}) {
    const { adminBranch = 'all' } = usePage().props;

    /* filter state */
    const [search, setSearch] = useState(filters.q || '');
    const [typeFilter, setTypeFilter] = useState('all');
    const [viewMode, setViewMode] = useState('grouped');
    const [expandedGroups, setExpandedGroups] = useState({});

    /* modal state */
    const [modalOpen, setModalOpen] = useState(false);
    const [editingRoom, setEditingRoom] = useState(null);

    /* image mode: 'url' | 'file' */
    const [imageMode, setImageMode] = useState('url');
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const fileInputRef = useRef(null);

    const [submitting, setSubmitting] = useState(false);

    const { data, setData, errors, setError, reset, clearErrors } =
        useForm(EMPTY_FORM);

    /* ---- dropdown options ---- */
    const destinationOptions = useMemo(
        () => [
            { value: 'all', label: 'All Branches' },
            ...destinations.map((d) => ({ value: d, label: d })),
        ],
        [destinations],
    );

    const modalDestOptions = useMemo(() => {
        const merged = Array.from(
            new Set([...Object.keys(DEST_PREFIX), ...destinations]),
        );
        return merged.map((d) => ({ value: d, label: d }));
    }, [destinations]);

    const categoryFilterOptions = [
        { value: 'all', label: 'All Categories' },
        { value: 'room', label: 'Rooms' },
        { value: 'suite', label: 'Suites' },
    ];

    const statusFilterOptions = [
        { value: 'all', label: 'All Statuses' },
        { value: 'Available', label: 'Available' },
        { value: 'Booked', label: 'Booked' },
        { value: 'Maintenance', label: 'Maintenance' },
    ];

    const modalCategoryOptions = [
        { value: 'room', label: 'Room' },
        { value: 'suite', label: 'Suite' },
    ];

    const modalStatusOptions = [
        { value: 'Available', label: 'Available' },
        { value: 'Booked', label: 'Booked' },
        { value: 'Maintenance', label: 'Maintenance' },
    ];

    /* ---- compute room number for destination + roomType ---- */
    const computeRoomNumber = useCallback(
        (dest, type) => {
            if (
                editingRoom &&
                dest === editingRoom.destination &&
                type === editingRoom.room_type
            ) {
                return editingRoom.room_number;
            }
            return suggestRoomNumber(
                dest,
                type,
                existingRoomNumbers,
                editingRoom?.room_number ?? null,
            );
        },
        [editingRoom, existingRoomNumbers],
    );

    /* ---- apply preset when type changes ---- */
    const applyPreset = useCallback(
        (type, currentDest) => {
            const preset = ROOM_TYPE_PRESETS[type];
            const dest = currentDest ?? data.destination;
            setData((prev) => ({
                ...prev,
                room_type: type,
                ...(preset
                    ? {
                          room_category: preset.category,
                          price_per_night: String(preset.price),
                          size_sqm: String(preset.size),
                          max_adults: String(preset.adults),
                          max_children: String(preset.children),
                          amenities: preset.amenities,
                          description: preset.desc,
                      }
                    : {}),
                room_number: computeRoomNumber(dest, type),
            }));
        },
        [computeRoomNumber, data.destination, setData],
    );

    /* ---- when destination changes, re-suggest number ---- */
    const handleDestChange = (val) => {
        setData((prev) => ({
            ...prev,
            destination: val,
            room_number: computeRoomNumber(val, prev.room_type),
        }));
    };

    /* ---- image file handling ---- */
    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setImageFile(file);
        const reader = new FileReader();
        reader.onload = (ev) => setImagePreview(ev.target.result);
        reader.readAsDataURL(file);
    };

    const clearImage = () => {
        setImageFile(null);
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        setData('image_path', '');
    };

    /* ---- filtered & grouped rooms ---- */
    const filteredRooms = useMemo(() => {
        if (typeFilter === 'all') return rooms;
        return rooms.filter((r) => r.room_type === typeFilter);
    }, [rooms, typeFilter]);

    const summary = useMemo(() => {
        let available = 0;
        let booked = 0;
        let maintenance = 0;
        for (const r of filteredRooms) {
            if (r.status === 'Available' && !r.current_booking) available += 1;
            else if (r.status === 'Maintenance') maintenance += 1;
            else booked += 1;
        }
        return {
            total: filteredRooms.length,
            available,
            booked,
            maintenance,
        };
    }, [filteredRooms]);

    const groupedRooms = useMemo(() => {
        const map = new Map();
        for (const room of filteredRooms) {
            const key = `${room.destination}::${room.room_type}`;
            if (!map.has(key)) {
                const preset = ROOM_TYPE_PRESETS[room.room_type];
                map.set(key, {
                    key,
                    destination: room.destination,
                    room_type: room.room_type,
                    room_category: room.room_category,
                    series: preset?.series ?? 99,
                    price_per_night: room.price_per_night,
                    size_sqm: room.size_sqm,
                    max_adults: room.max_adults,
                    max_children: room.max_children,
                    image_path: room.image_path,
                    items: [],
                    availableCount: 0,
                    occupiedCount: 0,
                    maintenanceCount: 0,
                });
            }
            const g = map.get(key);
            g.items.push(room);
            if (room.status === 'Maintenance') g.maintenanceCount += 1;
            else if (room.status === 'Booked' || room.current_booking)
                g.occupiedCount += 1;
            else g.availableCount += 1;
        }

        const groups = Array.from(map.values());
        groups.sort((a, b) => {
            if (a.destination !== b.destination)
                return a.destination.localeCompare(b.destination);
            return a.series - b.series;
        });
        for (const g of groups) {
            g.items.sort((a, b) =>
                a.room_number.localeCompare(b.room_number, undefined, {
                    numeric: true,
                }),
            );
        }
        return groups;
    }, [filteredRooms]);

    const typeFilterOptions = useMemo(() => {
        const types = Array.from(
            new Set([
                ...Object.keys(ROOM_TYPE_PRESETS),
                ...rooms.map((r) => r.room_type),
            ]),
        );
        return [
            { value: 'all', label: 'All Room Types' },
            ...types.map((t) => {
                const s = ROOM_TYPE_PRESETS[t]?.series;
                return {
                    value: t,
                    label: s ? `${s}xx · ${t}` : t,
                };
            }),
        ];
    }, [rooms]);

    const toggleGroup = (key) => {
        setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const allExpanded =
        groupedRooms.length > 0 &&
        groupedRooms.every((g) => Boolean(expandedGroups[g.key]));

    const toggleAllGroups = () => {
        if (allExpanded) {
            setExpandedGroups({});
        } else {
            const next = {};
            groupedRooms.forEach((g) => {
                next[g.key] = true;
            });
            setExpandedGroups(next);
        }
    };

    /* ---- open create modal ---- */
    const openCreateModal = (presetDest = null, presetType = null) => {
        setEditingRoom(null);
        clearErrors();
        reset();
        setImageMode('url');
        setImageFile(null);
        setImagePreview(null);
        const dest =
            typeof presetDest === 'string' && presetDest
                ? presetDest
                : adminBranch !== 'all'
                  ? adminBranch
                  : 'Phnom Penh';
        const defaultType =
            typeof presetType === 'string' && presetType
                ? presetType
                : 'Deluxe Room';
        const preset = ROOM_TYPE_PRESETS[defaultType];
        setData({
            ...EMPTY_FORM,
            destination: dest,
            room_type: defaultType,
            room_category: preset?.category || 'room',
            price_per_night: String(preset?.price || 115),
            size_sqm: String(preset?.size || 32),
            max_adults: String(preset?.adults || 2),
            max_children: String(preset?.children || 1),
            room_number: suggestRoomNumber(
                dest,
                defaultType,
                existingRoomNumbers,
            ),
            amenities: preset?.amenities || '',
            description: preset?.desc || '',
        });
        setModalOpen(true);
    };

    /* ---- open edit modal ---- */
    const openEditModal = (room) => {
        setEditingRoom(room);
        clearErrors();
        setImageMode('url');
        setImageFile(null);
        setImagePreview(null);
        setData({
            room_number: room.room_number,
            room_name: room.room_name,
            room_type: room.room_type,
            room_category: room.room_category || 'room',
            destination: room.destination,
            price_per_night: String(room.price_per_night),
            max_adults: String(room.max_adults),
            max_children: String(room.max_children),
            size_sqm: room.size_sqm ? String(room.size_sqm) : '',
            amenities: room.amenities || '',
            image_path: room.image_path || '',
            status: room.status,
            description: room.description || '',
            is_featured: Boolean(room.is_featured),
        });
        setModalOpen(true);
    };

    /* ---- submit ---- */
    const handleSubmit = (e) => {
        e.preventDefault();

        const fd = new FormData();
        Object.entries(data).forEach(([k, v]) => {
            if (k === 'image_path' && imageMode === 'file') return;
            if (k === 'is_featured') {
                fd.append(k, v ? '1' : '0');
                return;
            }
            fd.append(k, v === null || v === undefined ? '' : String(v));
        });
        if (imageMode === 'file' && imageFile) {
            fd.append('image', imageFile);
        }

        const url = editingRoom
            ? `/admin/rooms/${editingRoom.id}`
            : '/admin/rooms';

        if (editingRoom) {
            fd.append('_method', 'PUT');
        }

        router.post(url, fd, {
            forceFormData: true,
            preserveScroll: true,
            onStart: () => setSubmitting(true),
            onFinish: () => setSubmitting(false),
            onSuccess: () => setModalOpen(false),
            onError: (errs) => {
                clearErrors();
                Object.entries(errs).forEach(([field, message]) => {
                    setError(/** @type {any} */ (field), message);
                });
            },
        });
    };

    const handleDelete = (room) => {
        if (
            !window.confirm(
                `Delete ${room.room_number} (${room.room_name})? This cannot be undone.`,
            )
        ) {
            return;
        }
        router.delete(`/admin/rooms/${room.id}`, { preserveScroll: true });
    };

    const applyFilters = (overrides) => {
        router.get(
            '/admin/rooms',
            { ...filters, q: search, ...overrides },
            { preserveScroll: true, preserveState: true },
        );
    };

    /* ---------------------------------------------------------------- */
    /* Render                                                             */
    /* ---------------------------------------------------------------- */
    return (
        <>
            <Head title="Rooms & Suites" />
            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                            Inventory Management
                        </p>
                        <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                            Rooms &amp; Suites ({summary.total})
                        </h1>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <div className="inline-flex overflow-hidden rounded-lg border border-stone-200 bg-white p-0.5 dark:border-stone-800 dark:bg-[#181613]">
                            <button
                                type="button"
                                onClick={() => setViewMode('grouped')}
                                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                                    viewMode === 'grouped'
                                        ? 'bg-[#B5893D] text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                }`}
                            >
                                <Layers className="h-3.5 w-3.5" />
                                Grouped ({groupedRooms.length})
                            </button>
                            <button
                                type="button"
                                onClick={() => setViewMode('flat')}
                                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                                    viewMode === 'flat'
                                        ? 'bg-[#B5893D] text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                                }`}
                            >
                                <List className="h-3.5 w-3.5" />
                                Flat List
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={() => openCreateModal()}
                            className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#E6C580]"
                        >
                            <Plus className="h-4 w-4" />
                            Add Room / Suite
                        </button>
                    </div>
                </div>

                {/* Availability Summary Strip */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-xl border border-stone-200 bg-white px-4 py-3 dark:border-stone-800 dark:bg-[#181613]">
                        <div className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                            Total Units
                        </div>
                        <div className="mt-1 font-mono text-xl font-semibold text-stone-900 dark:text-white">
                            {summary.total}
                        </div>
                    </div>
                    <div className="rounded-xl border border-stone-200 bg-white px-4 py-3 dark:border-stone-800 dark:bg-[#181613]">
                        <div className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                            Available Now
                        </div>
                        <div className="mt-1 font-mono text-xl font-semibold text-emerald-600 dark:text-emerald-400">
                            {summary.available}
                        </div>
                    </div>
                    <div className="rounded-xl border border-stone-200 bg-white px-4 py-3 dark:border-stone-800 dark:bg-[#181613]">
                        <div className="text-[11px] font-medium text-sky-600 dark:text-sky-400">
                            Occupied / Booked
                        </div>
                        <div className="mt-1 font-mono text-xl font-semibold text-sky-600 dark:text-sky-400">
                            {summary.booked}
                        </div>
                    </div>
                    <div className="rounded-xl border border-stone-200 bg-white px-4 py-3 dark:border-stone-800 dark:bg-[#181613]">
                        <div className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
                            Maintenance
                        </div>
                        <div className="mt-1 font-mono text-xl font-semibold text-amber-600 dark:text-amber-400">
                            {summary.maintenance}
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-[#181613]">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            applyFilters({});
                        }}
                        className="relative flex min-w-52 flex-1 items-center"
                    >
                        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-stone-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search room #, name, type, destination..."
                            className="h-9 w-full rounded-lg border border-stone-200 bg-white pr-3 pl-9 text-xs text-stone-900 outline-none focus:border-[#B5893D] dark:border-stone-700 dark:bg-[#141210] dark:text-stone-100"
                        />
                    </form>

                    <div className="w-40">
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
                            className="h-9"
                        />
                    </div>

                    <div className="w-36">
                        <Dropdown
                            value={filters.category}
                            onChange={(val) => applyFilters({ category: val })}
                            options={categoryFilterOptions}
                            className="h-9"
                        />
                    </div>

                    <div className="w-52">
                        <Dropdown
                            value={typeFilter}
                            onChange={setTypeFilter}
                            options={typeFilterOptions}
                            className="h-9"
                        />
                    </div>

                    <div className="w-36">
                        <Dropdown
                            value={filters.status}
                            onChange={(val) => applyFilters({ status: val })}
                            options={statusFilterOptions}
                            className="h-9"
                        />
                    </div>

                    {viewMode === 'grouped' && groupedRooms.length > 0 && (
                        <button
                            type="button"
                            onClick={toggleAllGroups}
                            className="h-9 rounded-lg border border-stone-200 px-3 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                        >
                            {allExpanded ? 'Collapse All' : 'Expand All'}
                        </button>
                    )}
                </div>

                {/* Grouped Inventory View (default) */}
                {viewMode === 'grouped' ? (
                    groupedRooms.length === 0 ? (
                        <div className="rounded-2xl border border-stone-200 bg-white py-12 text-center text-xs text-stone-400 dark:border-stone-800 dark:bg-[#181613]">
                            <BedDouble className="mx-auto mb-2 h-6 w-6 opacity-50" />
                            No rooms found matching your filters.
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {groupedRooms.map((group) => {
                                const isOpen =
                                    Boolean(expandedGroups[group.key]) ||
                                    typeFilter !== 'all' ||
                                    Boolean(search.trim());
                                const total = group.items.length;
                                const availPct =
                                    total > 0
                                        ? Math.round(
                                              (group.availableCount / total) *
                                                  100,
                                          )
                                        : 0;
                                const nextNum = suggestRoomNumber(
                                    group.destination,
                                    group.room_type,
                                    existingRoomNumbers,
                                );

                                return (
                                    <div
                                        key={group.key}
                                        className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-[#181613]"
                                    >
                                        {/* Group Header Row */}
                                        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    toggleGroup(group.key)
                                                }
                                                className="flex min-w-0 flex-1 items-center gap-3 text-left"
                                            >
                                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-stone-100 text-stone-500 dark:bg-stone-800 dark:text-stone-400">
                                                    {isOpen ? (
                                                        <ChevronDown className="h-4 w-4" />
                                                    ) : (
                                                        <ChevronRight className="h-4 w-4" />
                                                    )}
                                                </span>

                                                <span className="shrink-0 rounded-md border border-[#B5893D]/40 bg-[#B5893D]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#916B29] dark:border-[#D4AD63]/35 dark:bg-[#D4AD63]/15 dark:text-[#E6C580]">
                                                    {group.series < 99
                                                        ? `${group.series}xx`
                                                        : '—'}
                                                </span>

                                                <div className="min-w-0">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="font-serif text-base font-semibold text-stone-900 dark:text-white">
                                                            {group.room_type}
                                                        </span>
                                                        <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-stone-500 uppercase dark:bg-stone-800 dark:text-stone-400">
                                                            {
                                                                group.room_category
                                                            }
                                                        </span>
                                                        {adminBranch ===
                                                            'all' && (
                                                            <span className="inline-flex items-center gap-1 text-[11px] text-stone-500 dark:text-stone-400">
                                                                <MapPin className="h-3 w-3 text-[#B5893D]" />
                                                                {
                                                                    group.destination
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="mt-0.5 flex flex-wrap items-center gap-3 text-[11px] text-stone-500 dark:text-stone-400">
                                                        <span className="font-mono font-semibold text-stone-700 dark:text-stone-200">
                                                            $
                                                            {group.price_per_night.toFixed(
                                                                0,
                                                            )}
                                                            /nt
                                                        </span>
                                                        <span>
                                                            {group.size_sqm
                                                                ? `${group.size_sqm} sqm`
                                                                : '—'}
                                                        </span>
                                                        <span>
                                                            {group.max_adults}A
                                                            ·{' '}
                                                            {group.max_children}
                                                            C
                                                        </span>
                                                    </div>
                                                </div>
                                            </button>

                                            {/* Right: Availability meter + Quick Add */}
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="text-right">
                                                        <div className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                                                            <span className="text-emerald-600 dark:text-emerald-400">
                                                                {
                                                                    group.availableCount
                                                                }
                                                            </span>
                                                            <span className="text-stone-400">
                                                                /{total}
                                                            </span>{' '}
                                                            <span className="text-[11px] font-normal text-stone-500">
                                                                avail
                                                            </span>
                                                        </div>
                                                        {(group.occupiedCount >
                                                            0 ||
                                                            group.maintenanceCount >
                                                                0) && (
                                                            <div className="text-[10px] text-stone-500">
                                                                {group.occupiedCount >
                                                                    0 &&
                                                                    `${group.occupiedCount} booked`}
                                                                {group.occupiedCount >
                                                                    0 &&
                                                                    group.maintenanceCount >
                                                                        0 &&
                                                                    ' · '}
                                                                {group.maintenanceCount >
                                                                    0 &&
                                                                    `${group.maintenanceCount} maint`}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="hidden h-2 w-20 overflow-hidden rounded-full bg-stone-200 sm:block dark:bg-stone-800">
                                                        <div
                                                            className="h-full rounded-full bg-emerald-500 transition-all"
                                                            style={{
                                                                width: `${availPct}%`,
                                                            }}
                                                        />
                                                    </div>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        openCreateModal(
                                                            group.destination,
                                                            group.room_type,
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 font-mono text-[11px] font-medium text-stone-700 transition-colors hover:border-[#B5893D] hover:text-[#B5893D] dark:border-stone-700 dark:text-stone-300 dark:hover:border-[#D4AD63] dark:hover:text-[#D4AD63]"
                                                    title={`Add ${nextNum}`}
                                                >
                                                    <Plus className="h-3 w-3" />
                                                    {nextNum}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Expanded Unit Table */}
                                        {isOpen && (
                                            <div className="border-t border-stone-100 dark:border-stone-800">
                                                <table className="w-full text-left text-xs">
                                                    <thead>
                                                        <tr className="bg-stone-50/70 text-[11px] text-stone-500 dark:bg-[#141210] dark:text-stone-400">
                                                            <th className="px-4 py-2 font-medium">
                                                                Unit #
                                                            </th>
                                                            <th className="px-4 py-2 font-medium">
                                                                Name
                                                            </th>
                                                            <th className="px-4 py-2 font-medium">
                                                                Rate
                                                            </th>
                                                            <th className="px-4 py-2 font-medium">
                                                                Status
                                                            </th>
                                                            <th className="px-4 py-2 font-medium">
                                                                Availability
                                                                Window
                                                            </th>
                                                            <th className="px-4 py-2 text-right font-medium">
                                                                Actions
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-stone-100 dark:divide-stone-800/70">
                                                        {group.items.map(
                                                            (room) => (
                                                                <tr
                                                                    key={
                                                                        room.id
                                                                    }
                                                                    className="hover:bg-stone-50/60 dark:hover:bg-stone-900/30"
                                                                >
                                                                    <td className="px-4 py-2">
                                                                        <div className="flex items-center gap-1.5">
                                                                            <span className="font-mono font-semibold text-[#B5893D] dark:text-[#E6C580]">
                                                                                {
                                                                                    room.room_number
                                                                                }
                                                                            </span>
                                                                            {room.is_featured && (
                                                                                <Sparkles className="h-3 w-3 text-[#B5893D]" />
                                                                            )}
                                                                        </div>
                                                                    </td>
                                                                    <td className="px-4 py-2 font-medium text-stone-800 dark:text-stone-200">
                                                                        {
                                                                            room.room_name
                                                                        }
                                                                    </td>
                                                                    <td className="px-4 py-2 font-mono text-stone-700 dark:text-stone-300">
                                                                        $
                                                                        {room.price_per_night.toFixed(
                                                                            0,
                                                                        )}
                                                                        /nt
                                                                    </td>
                                                                    <td className="px-4 py-2">
                                                                        <StatusBadge
                                                                            value={
                                                                                room.current_booking
                                                                                    ? 'Booked'
                                                                                    : room.status
                                                                            }
                                                                        />
                                                                    </td>
                                                                    <td className="px-4 py-2 text-[11px]">
                                                                        {room.current_booking ? (
                                                                            <span className="text-sky-600 dark:text-sky-400">
                                                                                Occupied
                                                                                until{' '}
                                                                                <span className="font-mono font-semibold">
                                                                                    {
                                                                                        room
                                                                                            .current_booking
                                                                                            .check_out_date
                                                                                    }
                                                                                </span>{' '}
                                                                                (
                                                                                {
                                                                                    room
                                                                                        .current_booking
                                                                                        .guest_name
                                                                                }
                                                                                )
                                                                            </span>
                                                                        ) : room.next_booking ? (
                                                                            <span className="text-stone-600 dark:text-stone-300">
                                                                                Free
                                                                                until{' '}
                                                                                <span className="font-mono font-semibold">
                                                                                    {
                                                                                        room
                                                                                            .next_booking
                                                                                            .check_in_date
                                                                                    }
                                                                                </span>{' '}
                                                                                (Next:{' '}
                                                                                {
                                                                                    room
                                                                                        .next_booking
                                                                                        .guest_name
                                                                                }
                                                                                )
                                                                            </span>
                                                                        ) : room.status ===
                                                                          'Maintenance' ? (
                                                                            <span className="text-amber-600 dark:text-amber-400">
                                                                                Under
                                                                                maintenance
                                                                            </span>
                                                                        ) : (
                                                                            <span className="text-emerald-600 dark:text-emerald-400">
                                                                                Available
                                                                                ·
                                                                                No
                                                                                upcoming
                                                                                bookings
                                                                            </span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-2 text-right">
                                                                        <div className="inline-flex items-center gap-1">
                                                                            <button
                                                                                type="button"
                                                                                onClick={() =>
                                                                                    openEditModal(
                                                                                        room,
                                                                                    )
                                                                                }
                                                                                className="rounded-md p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
                                                                                aria-label={`Edit ${room.room_number}`}
                                                                            >
                                                                                <Pencil className="h-3.5 w-3.5" />
                                                                            </button>
                                                                            <button
                                                                                type="button"
                                                                                onClick={() =>
                                                                                    handleDelete(
                                                                                        room,
                                                                                    )
                                                                                }
                                                                                className="rounded-md p-1.5 text-stone-500 hover:bg-rose-50 hover:text-rose-600 dark:text-stone-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                                                                                aria-label={`Delete ${room.room_number}`}
                                                                            >
                                                                                <Trash2 className="h-3.5 w-3.5" />
                                                                            </button>
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                            ),
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )
                ) : (
                    /* Flat Table View */
                    <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-[#181613]">
                        <table className="w-full text-left text-xs">
                            <thead>
                                <tr className="border-b border-stone-200 bg-stone-50/70 text-stone-500 dark:border-stone-800 dark:bg-[#141210] dark:text-stone-400">
                                    <th className="px-4 py-3 font-medium">
                                        Room
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Type &amp; Category
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Destination
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Size / Cap
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Rate
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-right font-medium">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                                {filteredRooms.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="py-12 text-center text-stone-400"
                                        >
                                            <BedDouble className="mx-auto mb-2 h-6 w-6 opacity-50" />
                                            No rooms found matching your
                                            filters.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredRooms.map((room) => (
                                        <tr
                                            key={room.id}
                                            className="hover:bg-stone-50/60 dark:hover:bg-stone-900/30"
                                        >
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    {room.image_path ? (
                                                        <img
                                                            src={
                                                                room.image_path
                                                            }
                                                            alt={room.room_name}
                                                            className="h-10 w-14 shrink-0 rounded-md object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded-md bg-stone-100 text-stone-400 dark:bg-stone-800">
                                                            <BedDouble className="h-4 w-4" />
                                                        </div>
                                                    )}
                                                    <div>
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="font-mono text-[11px] font-semibold text-[#B5893D] dark:text-[#E6C580]">
                                                                {
                                                                    room.room_number
                                                                }
                                                            </span>
                                                            {room.is_featured && (
                                                                <Sparkles className="h-3 w-3 text-[#B5893D]" />
                                                            )}
                                                        </div>
                                                        <div className="font-medium text-stone-900 dark:text-stone-100">
                                                            {room.room_name}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="font-medium text-stone-800 dark:text-stone-200">
                                                    {room.room_type}
                                                </div>
                                                <div className="text-[11px] tracking-wider text-stone-500 uppercase">
                                                    {room.room_category}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-stone-700 dark:text-stone-300">
                                                {room.destination}
                                            </td>
                                            <td className="px-4 py-3 text-stone-600 dark:text-stone-400">
                                                <div>
                                                    {room.size_sqm
                                                        ? `${room.size_sqm} sqm`
                                                        : '—'}
                                                </div>
                                                <div className="text-[11px]">
                                                    {room.max_adults}A ·{' '}
                                                    {room.max_children}C
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 font-mono font-semibold text-stone-900 dark:text-white">
                                                $
                                                {room.price_per_night.toFixed(
                                                    0,
                                                )}
                                                <span className="font-sans text-[10px] font-normal text-stone-500">
                                                    /nt
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusBadge
                                                    value={room.status}
                                                />
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <div className="inline-flex items-center gap-1">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openEditModal(room)
                                                        }
                                                        className="rounded-md p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
                                                        aria-label={`Edit ${room.room_number}`}
                                                    >
                                                        <Pencil className="h-3.5 w-3.5" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(room)
                                                        }
                                                        className="rounded-md p-1.5 text-stone-500 hover:bg-rose-50 hover:text-rose-600 dark:text-stone-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                                                        aria-label={`Delete ${room.room_number}`}
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* ============================================================ */}
            {/* Create / Edit Modal                                           */}
            {/* ============================================================ */}
            <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle className="font-serif text-2xl">
                            {editingRoom
                                ? `Edit ${editingRoom.room_number}`
                                : 'Add Room or Suite'}
                        </DialogTitle>
                    </DialogHeader>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-4 text-xs"
                        encType="multipart/form-data"
                    >
                        {/* Row 1: Room Number | Destination */}
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                    Room Number *
                                    <span className="ml-1 font-normal text-stone-400">
                                        (auto-suggested)
                                    </span>
                                </label>
                                <input
                                    type="text"
                                    value={data.room_number}
                                    onChange={(e) =>
                                        setData('room_number', e.target.value)
                                    }
                                    placeholder="PP-105"
                                    className={inputCls}
                                    required
                                />
                                {errors.room_number && (
                                    <p className="mt-1 text-rose-500">
                                        {errors.room_number}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                    Destination *
                                </label>
                                <Dropdown
                                    value={data.destination}
                                    onChange={handleDestChange}
                                    options={modalDestOptions}
                                    className="h-9"
                                />
                                {errors.destination && (
                                    <p className="mt-1 text-rose-500">
                                        {errors.destination}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Row 2: Room Name */}
                        <div>
                            <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                Room Name *
                            </label>
                            <input
                                type="text"
                                value={data.room_name}
                                onChange={(e) =>
                                    setData('room_name', e.target.value)
                                }
                                placeholder="e.g. Riverside Premium Balcony Room"
                                className={inputCls}
                                required
                            />
                            {errors.room_name && (
                                <p className="mt-1 text-rose-500">
                                    {errors.room_name}
                                </p>
                            )}
                        </div>

                        {/* Row 3: Category | Room Type */}
                        <div className="grid grid-cols-3 gap-3">
                            <div>
                                <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                    Category *
                                </label>
                                <Dropdown
                                    value={data.room_category}
                                    onChange={(val) =>
                                        setData('room_category', val)
                                    }
                                    options={modalCategoryOptions}
                                    className="h-9"
                                />
                            </div>

                            <div className="col-span-2">
                                <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                    Room Type *
                                    <span className="ml-1 font-normal text-stone-400">
                                        (auto-fills fields below)
                                    </span>
                                </label>
                                <Dropdown
                                    value={data.room_type}
                                    onChange={(val) =>
                                        applyPreset(val, data.destination)
                                    }
                                    options={ALL_ROOM_TYPE_OPTIONS}
                                    className="h-9"
                                />
                                {errors.room_type && (
                                    <p className="mt-1 text-rose-500">
                                        {errors.room_type}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Row 4: Price | Size | Adults | Children */}
                        <div className="grid grid-cols-4 gap-3">
                            <div>
                                <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                    Price/Night ($) *
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="1"
                                    value={data.price_per_night}
                                    onChange={(e) =>
                                        setData(
                                            'price_per_night',
                                            e.target.value,
                                        )
                                    }
                                    className={inputCls}
                                    required
                                />
                                {errors.price_per_night && (
                                    <p className="mt-1 text-rose-500">
                                        {errors.price_per_night}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                    Size (sqm)
                                </label>
                                <input
                                    type="number"
                                    min="10"
                                    value={data.size_sqm}
                                    onChange={(e) =>
                                        setData('size_sqm', e.target.value)
                                    }
                                    className={inputCls}
                                />
                            </div>
                            <div>
                                <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                    Max Adults *
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    max="12"
                                    value={data.max_adults}
                                    onChange={(e) =>
                                        setData('max_adults', e.target.value)
                                    }
                                    className={inputCls}
                                    required
                                />
                            </div>
                            <div>
                                <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                    Max Children
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    max="10"
                                    value={data.max_children}
                                    onChange={(e) =>
                                        setData('max_children', e.target.value)
                                    }
                                    className={inputCls}
                                />
                            </div>
                        </div>

                        {/* Row 5: Status | Featured */}
                        <div className="flex items-end gap-4">
                            <div className="w-48">
                                <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                    Status *
                                </label>
                                <Dropdown
                                    value={data.status}
                                    onChange={(val) => setData('status', val)}
                                    options={modalStatusOptions}
                                    className="h-9"
                                />
                            </div>
                            <label className="mb-2 inline-flex cursor-pointer items-center gap-2 font-medium text-stone-700 select-none dark:text-stone-300">
                                <Checkbox
                                    checked={data.is_featured}
                                    onCheckedChange={(checked) =>
                                        setData('is_featured', Boolean(checked))
                                    }
                                    className="border-stone-300 data-[state=checked]:border-[#B5893D] data-[state=checked]:bg-[#B5893D] data-[state=checked]:text-white dark:border-stone-700 dark:data-[state=checked]:border-[#D4AD63] dark:data-[state=checked]:bg-[#D4AD63] dark:data-[state=checked]:text-stone-950"
                                />
                                Featured on Home Page
                            </label>
                        </div>

                        {/* Row 6: Image — URL or File toggle */}
                        <div>
                            <label className="mb-1.5 block font-medium text-stone-700 dark:text-stone-300">
                                Image
                            </label>
                            {/* Mode toggle */}
                            <div className="mb-2 inline-flex overflow-hidden rounded-lg border border-stone-200 dark:border-stone-700">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setImageMode('url');
                                        setImageFile(null);
                                        setImagePreview(null);
                                    }}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium transition-colors ${
                                        imageMode === 'url'
                                            ? 'bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                            : 'text-stone-500 hover:text-stone-700 dark:hover:text-stone-300'
                                    }`}
                                >
                                    <LinkIcon className="h-3 w-3" />
                                    URL
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setImageMode('file');
                                        setData('image_path', '');
                                    }}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium transition-colors ${
                                        imageMode === 'file'
                                            ? 'bg-stone-900 text-white dark:bg-[#D4AD63] dark:text-stone-950'
                                            : 'text-stone-500 hover:text-stone-700 dark:hover:text-stone-300'
                                    }`}
                                >
                                    <Upload className="h-3 w-3" />
                                    Upload File
                                </button>
                            </div>

                            {imageMode === 'url' ? (
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        value={data.image_path}
                                        onChange={(e) =>
                                            setData(
                                                'image_path',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="https://images.unsplash.com/..."
                                        className={inputCls}
                                    />
                                    {data.image_path && (
                                        <img
                                            src={data.image_path}
                                            alt="preview"
                                            className="h-9 w-14 shrink-0 rounded-md object-cover"
                                            onError={(e) => {
                                                e.currentTarget.style.display =
                                                    'none';
                                            }}
                                        />
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-stone-300 p-3 transition-colors hover:border-[#B5893D] dark:border-stone-600 dark:hover:border-[#D4AD63]">
                                        <ImageIcon className="h-4 w-4 shrink-0 text-stone-400" />
                                        <span className="flex-1 truncate text-stone-500">
                                            {imageFile
                                                ? imageFile.name
                                                : 'Click to choose an image file…'}
                                        </span>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handleFileChange}
                                        />
                                    </label>
                                    {imagePreview && (
                                        <div className="relative">
                                            <img
                                                src={imagePreview}
                                                alt="preview"
                                                className="h-14 w-20 rounded-md object-cover"
                                            />
                                            <button
                                                type="button"
                                                onClick={clearImage}
                                                className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Row 7: Amenities */}
                        <div>
                            <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                Amenities{' '}
                                <span className="font-normal text-stone-400">
                                    (comma-separated, auto-filled from type)
                                </span>
                            </label>
                            <input
                                type="text"
                                value={data.amenities}
                                onChange={(e) =>
                                    setData('amenities', e.target.value)
                                }
                                placeholder="WiFi, AC, Smart TV, Minibar…"
                                className={inputCls}
                            />
                        </div>

                        {/* Row 8: Description */}
                        <div>
                            <label className="mb-1 block font-medium text-stone-700 dark:text-stone-300">
                                Description{' '}
                                <span className="font-normal text-stone-400">
                                    (auto-filled from type)
                                </span>
                            </label>
                            <textarea
                                rows={3}
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                className="w-full rounded-lg border border-stone-200 bg-white p-3 text-xs text-stone-900 transition-colors outline-none focus:border-[#B5893D] dark:border-stone-700 dark:bg-[#141210] dark:text-stone-100 dark:focus:border-[#D4AD63]"
                            />
                        </div>

                        {/* Footer */}
                        <div className="flex justify-end gap-2 pt-2">
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="rounded-lg border border-stone-200 px-3.5 py-2 font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="rounded-lg bg-stone-900 px-4 py-2 font-semibold text-white hover:bg-stone-800 disabled:opacity-50 dark:bg-[#D4AD63] dark:text-stone-950"
                            >
                                {editingRoom ? 'Save Changes' : 'Create Room'}
                            </button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminRooms.layout = {
    breadcrumbs: [
        { title: 'Admin Overview', href: '/admin' },
        { title: 'Rooms & Suites', href: '/admin/rooms' },
    ],
};
