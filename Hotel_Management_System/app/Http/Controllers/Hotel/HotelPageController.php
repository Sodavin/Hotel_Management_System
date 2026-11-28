<?php

namespace App\Http\Controllers\Hotel;

use App\Http\Controllers\Controller;
use App\Models\Room;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class HotelPageController extends Controller
{
    public function suites(): Response
    {
        $rooms = Room::query()
            ->available()
            ->withAvg(['reviews' => fn ($query) => $query->where('is_approved', true)], 'rating')
            ->withCount(['reviews' => fn ($query) => $query->where('is_approved', true)])
            ->orderByDesc('is_featured')
            ->orderBy('destination')
            ->orderBy('price_per_night')
            ->get()
            ->map(fn (Room $room) => $this->roomPreview($room));

        $destinations = Room::query()
            ->available()
            ->select(
                'destination',
                DB::raw('COUNT(*) as rooms_count'),
                DB::raw('MIN(price_per_night) as starting_price'),
                DB::raw('MAX(image_path) as image_path'),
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

        return Inertia::render('suites/index', [
            'rooms' => $rooms,
            'destinations' => $destinations,
        ]);
    }

    public function suiteDetail(Room $room): Response
    {
        abort_if($room->status !== 'Available', 404);

        $room->loadAvg(['reviews' => fn ($query) => $query->where('is_approved', true)], 'rating');
        $room->loadCount(['reviews' => fn ($query) => $query->where('is_approved', true)]);

        $reviews = $room->reviews()
            ->where('is_approved', true)
            ->latest()
            ->take(6)
            ->get()
            ->map(fn ($review) => [
                'id' => $review->id,
                'guest_name' => $review->guest_name,
                'rating' => (int) $review->rating,
                'comment' => $review->comment,
                'created_at' => $review->created_at?->format('M Y'),
            ]);

        $relatedRooms = Room::query()
            ->where('status', 'Available')
            ->where('id', '!=', $room->id)
            ->where('destination', $room->destination)
            ->withAvg(['reviews' => fn ($query) => $query->where('is_approved', true)], 'rating')
            ->withCount(['reviews' => fn ($query) => $query->where('is_approved', true)])
            ->orderByDesc('is_featured')
            ->take(3)
            ->get()
            ->map(fn (Room $related) => $this->roomPreview($related));

        $bookedRanges = $room->bookings()
            ->whereIn('booking_status', ['Pending', 'Confirmed', 'Checked-In'])
            ->where('check_out_date', '>=', now()->toDateString())
            ->orderBy('check_in_date')
            ->get(['check_in_date', 'check_out_date'])
            ->map(fn ($b) => [
                'check_in' => $b->check_in_date?->format('Y-m-d'),
                'check_out' => $b->check_out_date?->format('Y-m-d'),
            ]);

        return Inertia::render('suites/detail', [
            'room' => $this->roomPreview($room),
            'reviews' => $reviews,
            'relatedRooms' => $relatedRooms,
            'bookedRanges' => $bookedRanges,
        ]);
    }

    public function mekongViewPool(): Response
    {
        return Inertia::render('facilities/mekong-view-pool');
    }

    public function gym(): Response
    {
        return Inertia::render('facilities/gym');
    }

    public function steamAndSauna(): Response
    {
        return Inertia::render('facilities/steam-and-sauna');
    }

    public function laundry(): Response
    {
        return Inertia::render('facilities/laundry');
    }

    public function golf(): Response
    {
        return Inertia::render('facilities/golf');
    }

    public function spaAndMassage(): Response
    {
        return Inertia::render('facilities/spa-and-massage');
    }

    public function destinations(): Response
    {
        return Inertia::render('destinations/index');
    }

    public function experiences(): Response
    {
        return Inertia::render('experiences/index');
    }

    public function reviews(): Response
    {
        return Inertia::render('reviews/index');
    }

    public function about(): Response
    {
        return Inertia::render('about/index');
    }

    public function contact(): Response
    {
        return Inertia::render('contact/index');
    }

    public function concierge(): Response
    {
        return Inertia::render('concierge/index');
    }

    private function roomPreview(Room $room): array
    {
        return [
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
        ];
    }
}
