import { Link } from '@inertiajs/react';
import { Home } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
export function AppSidebarHeader({ breadcrumbs = [] }) {
    return (
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>

            <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-[#B5893D]/50 hover:text-[#916B29] dark:border-stone-800 dark:bg-[#181613] dark:text-stone-200 dark:hover:border-[#D4AD63]/50 dark:hover:text-[#E6C580]"
            >
                <Home className="h-3.5 w-3.5 text-[#B5893D] dark:text-[#D4AD63]" />
                <span>Homepage</span>
            </Link>
        </header>
    );
}
