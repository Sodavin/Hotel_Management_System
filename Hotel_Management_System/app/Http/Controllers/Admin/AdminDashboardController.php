<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Payment;
use App\Models\Review;
use App\Models\Room;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $branch = $request->session()->get('admin_branch', 'all');
        $hasBranch = $branch !== 'all';

        $totalRevenue = (float) Payment::query()
            ->where('payment_status', 'Paid')
            ->when($hasBranch, fn ($q) => $q->whereHas('booking.room', fn ($r) => $r->where('destination', $branch)))
            ->sum('amount_paid');

        $pendingPayments = (float) Payment::query()
            ->where('payment_status', 'Pending')
            ->when($hasBranch, fn ($q) => $q->whereHas('booking.room', fn ($r) => $r->where('destination', $branch)))
            ->sum('amount_paid');

        $roomBase = Room::query()->when($hasBranch, fn ($q) => $q->where('destination', $branch));
        $totalRooms = (clone $roomBase)->count();
        $availableRooms = (clone $roomBase)->where('status', 'Available')->count();
        $maintenanceRooms = (clone $roomBase)->where('status', 'Maintenance')->count();
        $roomCategoryCount = (clone $roomBase)->where('room_category', 'room')->count();
        $suiteCategoryCount = (clone $roomBase)->where('room_category', 'suite')->count();

        $bookingBase = Booking::query()
            ->when($hasBranch, fn ($q) => $q->whereHas('room', fn ($r) => $r->where('destination', $branch)));

        $activeBookings = (clone $bookingBase)
            ->whereIn('booking_status', ['Pending', 'Confirmed', 'Checked-In'])
            ->count();

        $checkedInToday = (clone $bookingBase)
            ->where('booking_status', 'Checked-In')
            ->count();

        $totalBookings = (clone $bookingBase)->count();
        $avgRating = Review::query()
            ->where('is_approved', true)
            ->when($hasBranch, fn ($q) => $q->whereHas('room', fn ($r) => $r->where('destination', $branch)))
            ->avg('rating');
        $pendingReviewsCount = Review::query()
            ->where('is_approved', false)
            ->when($hasBranch, fn ($q) => $q->whereHas('room', fn ($r) => $r->where('destination', $branch)))
            ->count();
        $totalGuests = User::where('role', 'Customer')->count();

        $destinationStats = DB::table('rooms')
            ->select(
                'rooms.destination',
                DB::raw('COUNT(DISTINCT rooms.id) as rooms_count'),
                DB::raw("SUM(CASE WHEN rooms.room_category = 'room' THEN 1 ELSE 0 END) as standard_rooms_count"),
                DB::raw("SUM(CASE WHEN rooms.room_category = 'suite' THEN 1 ELSE 0 END) as suites_count"),
                DB::raw('MIN(rooms.price_per_night) as min_price'),
                DB::raw('MAX(rooms.price_per_night) as max_price'),
            )
            ->groupBy('rooms.destination')
            ->orderByDesc('rooms_count')
            ->get()
            ->map(function ($row) {
                $bookingsCount = Booking::query()
                    ->whereHas('room', fn ($q) => $q->where('destination', $row->destination))
                    ->count();

                $revenue = (float) Payment::query()
                    ->where('payment_status', 'Paid')
                    ->whereHas('booking.room', fn ($q) => $q->where('destination', $row->destination))
                    ->sum('amount_paid');

                return [
                    'destination' => $row->destination,
                    'rooms_count' => (int) $row->rooms_count,
                    'standard_rooms_count' => (int) $row->standard_rooms_count,
                    'suites_count' => (int) $row->suites_count,
                    'min_price' => (float) $row->min_price,
                    'max_price' => (float) $row->max_price,
                    'bookings_count' => $bookingsCount,
                    'revenue' => $revenue,
                ];
            });

        $recentBookings = Booking::query()
            ->with(['room:id,room_number,room_name,room_type,destination', 'payment:id,booking_id,payment_status,payment_method'])
            ->when($hasBranch, fn ($q) => $q->whereHas('room', fn ($r) => $r->where('destination', $branch)))
            ->latest('id')
            ->limit(6)
            ->get()
            ->map(fn (Booking $b) => [
                'id' => $b->id,
                'booking_ref' => $b->booking_ref,
                'guest_name' => $b->guest_name,
                'guest_email' => $b->guest_email,
                'room_number' => $b->room?->room_number,
                'room_name' => $b->room?->room_name,
                'destination' => $b->room?->destination,
                'check_in_date' => $b->check_in_date?->format('Y-m-d'),
                'check_out_date' => $b->check_out_date?->format('Y-m-d'),
                'total_nights' => $b->total_nights,
                'total_amount' => (float) $b->total_amount,
                'booking_status' => $b->booking_status,
                'payment_status' => $b->payment->payment_status ?? 'Pending',
            ]);

        $pendingReviews = Review::query()
            ->with('room:id,room_name,destination')
            ->when($hasBranch, fn ($q) => $q->whereHas('room', fn ($r) => $r->where('destination', $branch)))
            ->latest('id')
            ->limit(4)
            ->get()
            ->map(fn (Review $r) => [
                'id' => $r->id,
                'guest_name' => $r->guest_name,
                'rating' => $r->rating,
                'comment' => $r->comment,
                'is_approved' => $r->is_approved,
                'room_name' => $r->room?->room_name,
                'destination' => $r->room?->destination,
                'created_at' => $r->created_at?->format('M d, Y'),
            ]);

        return Inertia::render('admin/index', [
            'kpis' => [
                'totalRevenue' => $totalRevenue,
                'pendingPayments' => $pendingPayments,
                'totalRooms' => $totalRooms,
                'availableRooms' => $availableRooms,
                'maintenanceRooms' => $maintenanceRooms,
                'roomCategoryCount' => $roomCategoryCount,
                'suiteCategoryCount' => $suiteCategoryCount,
                'activeBookings' => $activeBookings,
                'checkedInToday' => $checkedInToday,
                'totalBookings' => $totalBookings,
                'avgRating' => $avgRating ? round((float) $avgRating, 1) : 5.0,
                'pendingReviewsCount' => $pendingReviewsCount,
                'totalGuests' => $totalGuests,
            ],
            'destinationStats' => $destinationStats,
            'recentBookings' => $recentBookings,
            'pendingReviews' => $pendingReviews,
        ]);
    }
}
