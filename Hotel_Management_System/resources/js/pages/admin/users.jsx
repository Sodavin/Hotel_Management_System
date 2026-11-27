import { Head, router, usePage } from '@inertiajs/react';
import { Search, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { Dropdown } from '@/components/hotel/dropdown';

const ROLE_FILTER_OPTIONS = [
    { value: 'all', label: 'All Roles' },
    { value: 'Admin', label: 'Admin' },
    { value: 'Customer', label: 'Customer' },
];

const ROLE_ROW_OPTIONS = [
    { value: 'Admin', label: 'Admin' },
    { value: 'Customer', label: 'Customer' },
];

export default function AdminUsers({ users = [], filters }) {
    const { auth } = usePage().props;
    const [search, setSearch] = useState(filters.q || '');

    const applyFilters = (overrides) => {
        router.get(
            '/admin/users',
            { ...filters, q: search, ...overrides },
            { preserveScroll: true, preserveState: true },
        );
    };

    const handleRoleChange = (userId, role) => {
        router.patch(
            `/admin/users/${userId}/role`,
            { role },
            { preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Guests & Staff" />
            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                        Accounts Directory
                    </p>
                    <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                        Guests &amp; Staff ({users.length})
                    </h1>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-[#181613]">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            applyFilters({});
                        }}
                        className="relative flex min-w-56 flex-1 items-center"
                    >
                        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-stone-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search name, email, phone..."
                            className="h-9 w-full rounded-lg border border-stone-200 bg-white pr-3 pl-9 text-xs text-stone-900 outline-none focus:border-[#B5893D] dark:border-stone-700 dark:bg-[#141210] dark:text-stone-100"
                        />
                    </form>

                    <div className="w-36">
                        <Dropdown
                            value={filters.role}
                            onChange={(val) => applyFilters({ role: val })}
                            options={ROLE_FILTER_OPTIONS}
                            className="h-9"
                        />
                    </div>
                </div>

                {/* Users Table */}
                <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-[#181613]">
                    <table className="w-full text-left text-xs">
                        <thead>
                            <tr className="border-b border-stone-200 bg-stone-50/70 text-stone-500 dark:border-stone-800 dark:bg-[#141210] dark:text-stone-400">
                                <th className="px-4 py-3 font-medium">User</th>
                                <th className="px-4 py-3 font-medium">Phone</th>
                                <th className="px-4 py-3 font-medium">
                                    Activity
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Verified
                                </th>
                                <th className="px-4 py-3 font-medium">Role</th>
                                <th className="px-4 py-3 text-right font-medium">
                                    Change Role
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                            {users.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="py-12 text-center text-stone-400"
                                    >
                                        <Users className="mx-auto mb-2 h-6 w-6 opacity-50" />
                                        No users found.
                                    </td>
                                </tr>
                            ) : (
                                users.map((u) => {
                                    const isSelf = auth?.user?.id === u.id;
                                    return (
                                        <tr
                                            key={u.id}
                                            className="hover:bg-stone-50/60 dark:hover:bg-stone-900/30"
                                        >
                                            <td className="px-4 py-3">
                                                <div className="font-medium text-stone-900 dark:text-stone-100">
                                                    {u.name}
                                                    {isSelf && (
                                                        <span className="ml-1.5 text-[10px] text-[#B5893D]">
                                                            (You)
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-[11px] text-stone-500">
                                                    {u.email}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-stone-600 dark:text-stone-300">
                                                {u.phone || '—'}
                                            </td>
                                            <td className="px-4 py-3 text-stone-600 dark:text-stone-400">
                                                {u.bookings_count} bookings ·{' '}
                                                {u.reviews_count} reviews
                                            </td>
                                            <td className="px-4 py-3">
                                                {u.verified ? (
                                                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                                                        <ShieldCheck className="h-3.5 w-3.5" />
                                                        Verified
                                                    </span>
                                                ) : (
                                                    <span className="text-stone-400">
                                                        Unverified
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusBadge value={u.role} />
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <div className="ml-auto w-28">
                                                    <Dropdown
                                                        value={u.role}
                                                        disabled={isSelf}
                                                        onChange={(val) =>
                                                            handleRoleChange(
                                                                u.id,
                                                                val,
                                                            )
                                                        }
                                                        options={
                                                            ROLE_ROW_OPTIONS
                                                        }
                                                        className="h-8"
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

AdminUsers.layout = {
    breadcrumbs: [
        { title: 'Admin Overview', href: '/admin' },
        { title: 'Guests & Staff', href: '/admin/users' },
    ],
};
