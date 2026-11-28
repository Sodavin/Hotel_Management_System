import { Head } from '@inertiajs/react';
import { ViewDetailSuite } from '@/components/hotel/view-detail-suite';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';

export default function SuiteDetailPage({
    room,
    reviews = [],
    relatedRooms = [],
    bookedRanges = [],
}) {
    return (
        <HotelLayout>
            <Head title={room ? room.room_name : 'Suite Details'} />
            {room && (
                <ViewDetailSuite
                    room={room}
                    reviews={reviews}
                    relatedRooms={relatedRooms}
                    bookedRanges={bookedRanges}
                />
            )}
        </HotelLayout>
    );
}
