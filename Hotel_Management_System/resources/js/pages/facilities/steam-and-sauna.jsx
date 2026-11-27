import { Head } from '@inertiajs/react';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';

export default function SteamAndSaunaPage() {
    return (
        <HotelLayout>
            <Head title="Steam and Sauna" />
            <section className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
                <div className="animate-fade-in-up stagger-1 min-h-[50vh]" />
            </section>
        </HotelLayout>
    );
}
