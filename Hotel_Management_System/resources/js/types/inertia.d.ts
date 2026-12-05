import '@inertiajs/core';

export interface AuthUser {
    id: number;
    name: string;
    full_name?: string | null;
    email: string;
    phone?: string | null;
    role: string;
    avatar?: string | null;
    email_verified_at?: string | null;
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        flashDataType: {
            toast?: {
                type: 'success' | 'error' | 'info' | 'warning';
                message: string;
            };
        };
        sharedPageProps: {
            name: string;
            auth: {
                user: AuthUser | null;
            };
            adminBranch?: string;
            adminBranches?: string[];
            flash: {
                success?: string | null;
                error?: string | null;
            };
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
