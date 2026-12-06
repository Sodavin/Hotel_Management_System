<?php

namespace App\Http\Controllers\Hotel;

use App\Http\Controllers\Controller;
use App\Models\ContactInquiry;
use App\Models\Review;
use App\Models\Room;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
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

        $destinations = $this->availableDestinations();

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
        $baseDestinations = $this->availableDestinations();

        $categoryStats = DB::table('rooms')
            ->where('status', 'Available')
            ->select(
                'destination',
                DB::raw("SUM(CASE WHEN room_category = 'suite' THEN 1 ELSE 0 END) as suites_count"),
                DB::raw("SUM(CASE WHEN room_category = 'room' THEN 1 ELSE 0 END) as standard_rooms_count"),
            )
            ->groupBy('destination')
            ->get()
            ->keyBy('destination');

        $reviewStats = DB::table('reviews')
            ->join('rooms', 'reviews.room_id', '=', 'rooms.id')
            ->where('reviews.is_approved', true)
            ->where('rooms.status', 'Available')
            ->select(
                'rooms.destination',
                DB::raw('AVG(reviews.rating) as avg_rating'),
                DB::raw('COUNT(*) as reviews_count'),
            )
            ->groupBy('rooms.destination')
            ->get()
            ->keyBy('destination');

        $signatureSuites = Room::query()
            ->available()
            ->where('room_category', 'suite')
            ->orderByDesc('is_featured')
            ->orderByDesc('price_per_night')
            ->get([
                'id',
                'room_name',
                'room_type',
                'destination',
                'price_per_night',
                'size_sqm',
                'image_path',
            ])
            ->groupBy('destination')
            ->map(fn (Collection $group) => $group->first());

        $destinations = $baseDestinations->map(function (array $dest) use ($categoryStats, $reviewStats, $signatureSuites) {
            $name = $dest['name'];
            $cat = $categoryStats->get($name);
            $rev = $reviewStats->get($name);
            $suite = $signatureSuites->get($name);

            return [
                'name' => $name,
                'rooms_count' => $dest['rooms_count'],
                'suites_count' => $cat !== null ? (int) $cat->suites_count : 0,
                'standard_rooms_count' => $cat !== null ? (int) $cat->standard_rooms_count : 0,
                'starting_price' => $dest['starting_price'],
                'image_path' => $dest['image_path'],
                'avg_rating' => $rev !== null ? round((float) $rev->avg_rating, 1) : 5.0,
                'reviews_count' => $rev !== null ? (int) $rev->reviews_count : 0,
                'signature_suite' => $suite !== null ? [
                    'id' => $suite->id,
                    'room_name' => $suite->room_name,
                    'room_type' => $suite->room_type,
                    'price_per_night' => (float) $suite->price_per_night,
                    'size_sqm' => $suite->size_sqm,
                    'image_path' => $suite->image_path,
                ] : null,
            ];
        })->values();

        $avgRating = Review::where('is_approved', true)->avg('rating');
        $minPrice = $destinations->min('starting_price');

        return Inertia::render('destinations/index', [
            'destinations' => $destinations,
            'stats' => [
                'totalDestinations' => $destinations->count(),
                'totalRooms' => Room::available()->count(),
                'startingPrice' => $minPrice !== null ? (float) $minPrice : 0.0,
                'avgRating' => round((float) ($avgRating ?? 5.0), 1),
            ],
        ]);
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
        $destinations = $this->availableDestinations();
        $avgRating = Review::where('is_approved', true)->avg('rating');

        return Inertia::render('about/index', [
            'destinations' => $destinations,
            'stats' => [
                'totalRooms' => Room::available()->count(),
                'totalDestinations' => $destinations->count(),
                'avgRating' => round((float) ($avgRating ?? 5.0), 1),
            ],
        ]);
    }

    public function contact(Request $request): Response
    {
        return Inertia::render('contact/index', [
            'submittedInquiry' => $request->session()->get('contact_inquiry'),
        ]);
    }

    public function storeContact(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:120'],
            'phone' => ['nullable', 'string', 'max:40'],
            'destination' => ['required', 'string', 'max:80'],
            'topic' => ['required', 'string', 'max:100'],
            'dates' => ['nullable', 'string', 'max:120'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $reference = 'GS-INQ-'.Str::upper(Str::random(6));

        $inquiry = ContactInquiry::create([
            'reference' => $reference,
            'user_id' => $request->user()?->id,
            'name' => trim($validated['name']),
            'email' => trim($validated['email']),
            'phone' => isset($validated['phone']) ? trim($validated['phone']) : null,
            'destination' => trim($validated['destination']),
            'topic' => trim($validated['topic']),
            'dates' => isset($validated['dates']) ? trim($validated['dates']) : null,
            'message' => trim($validated['message']),
            'status' => 'New',
        ]);

        return back()
            ->with('success', 'Your inquiry has been received by our hospitality desk.')
            ->with('contact_inquiry', [
                'reference' => $inquiry->reference,
                'name' => $inquiry->name,
                'email' => $inquiry->email,
                'destination' => $inquiry->destination,
                'topic' => $inquiry->topic,
            ]);
    }

    public function concierge(): Response
    {
        return Inertia::render('concierge/index');
    }

    /**
     * @return Collection<int, array{name: string, rooms_count: int, starting_price: float, image_path: string|null}>
     */
    private function availableDestinations(): Collection
    {
        return DB::table('rooms')
            ->where('status', 'Available')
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
                'name' => (string) $row->destination,
                'rooms_count' => (int) $row->rooms_count,
                'starting_price' => (float) $row->starting_price,
                'image_path' => $row->image_path !== null ? (string) $row->image_path : null,
            ]);
    }

    /**
     * @return array<string, mixed>
     */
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
