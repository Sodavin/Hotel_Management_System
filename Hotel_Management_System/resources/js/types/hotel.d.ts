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
    images?: string[];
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
