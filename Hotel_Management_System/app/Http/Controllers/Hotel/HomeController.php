<?php

namespace App\Http\Controllers\Hotel;

use App\Http\Controllers\Controller;
use App\Models\Review;
use App\Models\Room;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Display the GrandStay Hotel home page.
     */
    public function __invoke(): Response
    {
        $featuredRooms = Room::query()
            ->available()
            ->withAvg(['reviews' => fn ($q) => $q->where('is_approved', true)], 'rating')
            ->withCount(['reviews' => fn ($q) => $q->where('is_approved', true)])
            ->orderByDesc('is_featured')
            ->orderBy('price_per_night')
            ->limit(6)
            ->get()
            ->map(fn (Room $room) => [
                'id' => $room->id,
                'room_number' => $room->room_number,
                'room_name' => $room->room_name,
                'room_type' => $room->room_type,
                'room_category' => $room->room_category,
                'size_sqm' => $room->size_sqm,
                'destination' => $room->destination,
                'price_per_night' => (float) $room->price_per_night,
                'max_adults' => $room->max_adults,
                'max_children' => $room->max_children,
                'amenities' => $room->amenities_list,
                'image_path' => $room->image_path,
                'images' => $room->images ?? [],
                'status' => $room->status,
                'description' => $room->description,
                'is_featured' => $room->is_featured,
                'rating' => $room->reviews_avg_rating ? round((float) $room->reviews_avg_rating, 1) : 5.0,
                'reviews_count' => (int) $room->reviews_count,
            ]);

        $destinations = DB::table('rooms')
            ->select(
                'destination',
                DB::raw('COUNT(*) as rooms_count'),
                DB::raw('MIN(price_per_night) as starting_price'),
                DB::raw('MAX(image_path) as image_path')
            )
            ->groupBy('destination')
            ->orderByDesc('rooms_count')
            ->get()
            ->map(fn ($row) => [
                'name' => $row->destination,
                'rooms_count' => (int) $row->rooms_count,
                'starting_price' => (float) $row->starting_price,
                'image_path' => $row->image_path,
            ]);

        $reviews = Review::query()
            ->with('room:id,room_name,destination')
            ->where('is_approved', true)
            ->latest()
            ->limit(3)
            ->get()
            ->map(fn (Review $review) => [
                'id' => $review->id,
                'guest_name' => $review->guest_name,
                'rating' => $review->rating,
                'comment' => $review->comment,
                'room_name' => $review->room->room_name ?? 'GrandStay Suite',
                'destination' => $review->room->destination ?? 'Cambodia',
            ]);

        return Inertia::render('home/index', [
            'featuredRooms' => $featuredRooms,
            'destinations' => $destinations,
            'reviews' => $reviews,
            'stats' => [
                'totalRooms' => Room::count(),
                'totalDestinations' => $destinations->count(),
                'avgRating' => round((float) (Review::where('is_approved', true)->avg('rating') ?? 5.0), 1),
            ],
        ]);
    }
}
