import { Head } from '@inertiajs/react';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';
import { SuiteAndRooms } from '@/components/hotel/suite-and-rooms';

export default function SuitesPage({ rooms = [], destinations = [] }) {
    return (
        <HotelLayout transparentNavbar>
            <Head title="Suites & Rooms" />
            <SuiteAndRooms rooms={rooms} destinations={destinations} />
        </HotelLayout>
    );
}
