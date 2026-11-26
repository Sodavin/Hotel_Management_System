export type HotelRoomPreview = {
    id: number;
    room_number: string;
    room_name: string;
    room_type: string;
    destination: string;
    price_per_night: number;
    max_adults: number;
    max_children: number;
    amenities: string[];
    image_path: string | null;
    status: string;
    description: string | null;
    is_featured: boolean;
    rating: number;
    reviews_count: number;
};

export type DestinationSummary = {
    name: string;
    rooms_count: number;
    starting_price: number;
    image_path: string | null;
};

export type ReviewPreview = {
    id: number;
    guest_name: string;
    rating: number;
    comment: string | null;
    room_name: string;
    destination: string;
};

export type HomeStats = {
    totalRooms: number;
    totalDestinations: number;
    avgRating: number;
};

export type HomePageProps = {
    featuredRooms: HotelRoomPreview[];
    destinations: DestinationSummary[];
    reviews: ReviewPreview[];
    stats: HomeStats;
};
