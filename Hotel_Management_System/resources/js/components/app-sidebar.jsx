import { Link, router, usePage } from '@inertiajs/react';
import {
    BedDouble,
    Building2,
    CalendarCheck2,
    CalendarRange,
    CreditCard,
    ExternalLink,
    LayoutGrid,
    MapPin,
    MessageSquareQuote,
    Palette,
    Settings,
    ShieldCheck,
    Sparkles,
    Users,
} from 'lucide-react';
import { Dropdown } from '@/components/hotel/dropdown';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';

const adminNavItems = [
    {
        title: 'Overview',
        href: '/admin',
        icon: LayoutGrid,
    },
    {
        title: 'Calendar',
        href: '/admin/calendar',
        icon: CalendarRange,
    },
    {
        title: 'Rooms & Suites',
        href: '/admin/rooms',
        icon: BedDouble,
    },
    {
        title: 'Bookings',
        href: '/admin/bookings',
        icon: CalendarCheck2,
    },
    {
        title: 'Payments',
        href: '/admin/payments',
        icon: CreditCard,
    },
    {
        title: 'Reviews',
        href: '/admin/reviews',
        icon: MessageSquareQuote,
    },
    {
        title: 'Guests & Staff',
        href: '/admin/users',
        icon: Users,
    },
];

const customerNavItems = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'My Bookings',
        href: '/my-bookings',
        icon: CalendarCheck2,
    },
    {
        title: 'Browse Suites',
        href: '/suites',
        icon: BedDouble,
    },
    {
        title: 'AI Concierge',
        href: '/concierge',
        icon: Sparkles,
    },
    {
        title: 'Profile Settings',
        href: '/settings/profile',
        icon: Settings,
    },
    {
        title: 'Security',
        href: '/settings/security',
        icon: ShieldCheck,
    },
    {
        title: 'Appearance',
        href: '/settings/appearance',
        icon: Palette,
    },
];

const footerNavItems = [
    {
        title: 'Public Website',
        href: '/',
        icon: ExternalLink,
    },
];

function GrandStaySidebarLogo({ isAdmin }) {
    return (
        <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#B5893D]/40 bg-[#B5893D]/10 text-[#B5893D] dark:border-[#D4AD63]/40 dark:text-[#D4AD63]">
                <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4.5 w-4.5"
                    role="img"
                    aria-label="GrandStay Logo"
                >
                    <path
                        d="M7.5 25V14.5C7.5 9.80558 11.3056 6 16 6C20.6944 6 24.5 9.80558 24.5 14.5V25"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                    />
                    <path
                        d="M11.5 25V15.25C11.5 12.7647 13.5147 10.75 16 10.75C18.4853 10.75 20.5 12.7647 20.5 15.25V25"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeOpacity="0.72"
                        strokeLinecap="round"
                    />
                    <circle cx="16" cy="15.75" r="1.85" fill="currentColor" />
                    <path
                        d="M5.5 25H26.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                    />
                </svg>
            </div>
            <div className="grid flex-1 text-left leading-none group-data-[collapsible=icon]:hidden">
                <span className="font-serif text-lg font-semibold tracking-tight text-stone-900 dark:text-stone-100">
                    GrandStay
                </span>
                <span className="mt-0.5 text-[9px] font-medium tracking-[0.22em] text-[#B5893D] uppercase dark:text-[#D4AD63]">
                    {isAdmin ? 'Admin Portal' : 'Hotels & Resorts'}
                </span>
            </div>
        </div>
    );
}

export function AppSidebar() {
    const { auth, adminBranch = 'all', adminBranches = [] } = usePage().props;
    const isAdmin = auth?.user?.role === 'Admin';
    const navItems = isAdmin ? adminNavItems : customerNavItems;
    const homeHref = isAdmin ? '/admin' : dashboard();

    const branchOptions = [
        {
            value: 'all',
            label: 'All Branches',
            icon: <Building2 className="h-3.5 w-3.5" />,
        },
        ...adminBranches.map((branch) => ({
            value: branch,
            label: branch,
            icon: <MapPin className="h-3.5 w-3.5" />,
        })),
    ];

    const handleBranchChange = (branch) => {
        router.post('/admin/branch', { branch }, { preserveScroll: true });
    };

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={homeHref} prefetch>
                                <GrandStaySidebarLogo isAdmin={isAdmin} />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>

                {isAdmin && adminBranches.length > 0 && (
                    <div className="px-2 pt-1 pb-2 group-data-[collapsible=icon]:hidden">
                        <Dropdown
                            label="Active Branch"
                            value={adminBranch}
                            onChange={handleBranchChange}
                            options={branchOptions}
                            icon={<MapPin className="h-3 w-3" />}
                            className="h-9"
                        />
                    </div>
                )}
            </SidebarHeader>

            <SidebarContent>
                <NavMain
                    items={navItems}
                    label={isAdmin ? 'Management' : 'Platform'}
                />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
