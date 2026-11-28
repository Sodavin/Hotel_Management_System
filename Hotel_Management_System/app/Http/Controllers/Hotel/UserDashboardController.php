<?php

namespace App\Http\Controllers\Hotel;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserDashboardController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        $user = $request->user();

        if ($user->isAdmin()) {
            return redirect()->route('admin.dashboard');
        }

        // All bookings for this user
        $bookings = Booking::query()
            ->where('user_id', $user->id)
            ->with([
                'room:id,room_number,room_name,room_type,destination,image_path',
                'payment:id,booking_id,amount_paid,payment_status',
            ])
            ->latest('id')
            ->get();

        // Stats
        $totalBookings   = $bookings->count();
        $activeBookings  = $bookings->whereIn('booking_status', ['Pending', 'Confirmed', 'Checked-In'])->count();
        $completedStays  = $bookings->where('booking_status', 'Checked-Out')->count();
        $totalSpent      = $bookings
            ->filter(fn ($b) => $b->payment && $b->payment->payment_status === 'Paid')
            ->sum(fn ($b) => (float) $b->payment->amount_paid);

        // Recent 5 bookings
        $recentBookings = $bookings->take(5)->map(fn (Booking $b) => [
            'id'             => $b->id,
            'booking_ref'    => $b->booking_ref,
            'room_name'      => $b->room?->room_name,
            'room_number'    => $b->room?->room_number,
            'destination'    => $b->room?->destination,
            'image_path'     => $b->room?->image_path,
            'check_in_date'  => $b->check_in_date?->format('M d, Y'),
            'check_out_date' => $b->check_out_date?->format('M d, Y'),
            'total_nights'   => $b->total_nights,
            'total_amount'   => (float) $b->total_amount,
            'booking_status' => $b->booking_status,
            'payment_status' => $b->payment?->payment_status ?? 'Pending',
            'booking_date'   => $b->booking_date?->format('M d, Y'),
        ]);

        // Upcoming (next check-in)
        $upcoming = $bookings
            ->whereIn('booking_status', ['Confirmed', 'Pending'])
            ->where(fn ($b) => $b->check_in_date && $b->check_in_date->isFuture())
            ->sortBy('check_in_date')
            ->first();

        $upcomingData = $upcoming ? [
            'booking_ref'    => $upcoming->booking_ref,
            'room_name'      => $upcoming->room?->room_name,
            'room_number'    => $upcoming->room?->room_number,
            'destination'    => $upcoming->room?->destination,
            'image_path'     => $upcoming->room?->image_path,
            'check_in_date'  => $upcoming->check_in_date?->format('M d, Y'),
            'check_out_date' => $upcoming->check_out_date?->format('M d, Y'),
            'total_nights'   => $upcoming->total_nights,
            'booking_status' => $upcoming->booking_status,
            'days_until'     => (int) now()->diffInDays($upcoming->check_in_date, false),
        ] : null;

        return Inertia::render('dashboard', [
            'stats' => [
                'total_bookings'  => $totalBookings,
                'active_bookings' => $activeBookings,
                'completed_stays' => $completedStays,
                'total_spent'     => $totalSpent,
            ],
            'recentBookings' => $recentBookings,
            'upcoming'       => $upcomingData,
        ]);
    }
}
