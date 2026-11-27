<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Room;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminCalendarController extends Controller
{
    public function index(Request $request): Response
    {
        $days = in_array((int) $request->input('days'), [7, 14, 30], true)
            ? (int) $request->input('days')
            : 14;

        $startParam = $request->input('start');
        try {
            $windowStart = $startParam
                ? Carbon::parse($startParam)->startOfDay()
                : Carbon::today()->subDays(2);
        } catch (\Throwable) {
            $windowStart = Carbon::today()->subDays(2);
        }

        $windowEnd = $windowStart->copy()->addDays($days);

        $branch = $request->session()->get('admin_branch', 'all');
        $destination = $branch !== 'all'
            ? $branch
            : $request->input('destination', 'all');
        $category = $request->input('category', 'all');
        $showCancelled = $request->boolean('show_cancelled', false);

        $rooms = Room::query()
            ->when($destination !== 'all', fn ($q) => $q->where('destination', $destination))
            ->when($category !== 'all', fn ($q) => $q->where('room_category', $category))
            ->orderBy('destination')
            ->orderBy('room_category')
            ->orderBy('room_number')
            ->get()
            ->map(fn (Room $room) => [
                'id' => $room->id,
                'room_number' => $room->room_number,
                'room_name' => $room->room_name,
                'room_type' => $room->room_type,
                'room_category' => $room->room_category,
                'destination' => $room->destination,
                'price_per_night' => (float) $room->price_per_night,
                'status' => $room->status,
            ]);

        $roomIds = $rooms->pluck('id');

        $bookings = Booking::query()
            ->with('payment:id,booking_id,payment_status,payment_method')
            ->whereIn('room_id', $roomIds)
            ->when(! $showCancelled, fn ($q) => $q->where('booking_status', '!=', 'Cancelled'))
            ->whereDate('check_in_date', '<', $windowEnd->toDateString())
            ->whereDate('check_out_date', '>', $windowStart->toDateString())
            ->orderBy('check_in_date')
            ->get()
            ->map(fn (Booking $b) => [
                'id' => $b->id,
                'booking_ref' => $b->booking_ref,
                'room_id' => $b->room_id,
                'guest_name' => $b->guest_name,
                'guest_email' => $b->guest_email,
                'guest_phone' => $b->guest_phone,
                'check_in_date' => $b->check_in_date->format('Y-m-d'),
                'check_out_date' => $b->check_out_date->format('Y-m-d'),
                'total_nights' => $b->total_nights,
                'adults_count' => $b->adults_count,
                'children_count' => $b->children_count,
                'total_amount' => (float) $b->total_amount,
                'booking_status' => $b->booking_status,
                'special_requests' => $b->special_requests,
                'payment_status' => $b->payment?->payment_status ?? 'Pending',
                'payment_method' => $b->payment?->payment_method,
            ]);

        $destinations = Room::query()
            ->select('destination')
            ->distinct()
            ->orderBy('destination')
            ->pluck('destination');

        return Inertia::render('admin/calendar', [
            'rooms' => $rooms,
            'bookings' => $bookings,
            'destinations' => $destinations,
            'filters' => [
                'start' => $windowStart->format('Y-m-d'),
                'days' => $days,
                'destination' => $destination,
                'category' => $category,
                'show_cancelled' => $showCancelled,
            ],
        ]);
    }
}
