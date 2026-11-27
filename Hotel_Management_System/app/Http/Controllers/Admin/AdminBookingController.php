<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Room;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminBookingController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->input('q', ''));
        $status = $request->input('status', 'all');
        $branch = $request->session()->get('admin_branch', 'all');
        $destination = $branch !== 'all'
            ? $branch
            : $request->input('destination', 'all');

        $bookings = Booking::query()
            ->with([
                'room:id,room_number,room_name,room_type,room_category,destination',
                'payment:id,booking_id,amount_paid,payment_method,payment_status,transaction_ref',
            ])
            ->when($status !== 'all', fn ($q) => $q->where('booking_status', $status))
            ->when($destination !== 'all', fn ($q) => $q->whereHas('room', fn ($r) => $r->where('destination', $destination)))
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('booking_ref', 'like', "%{$search}%")
                        ->orWhere('guest_name', 'like', "%{$search}%")
                        ->orWhere('guest_email', 'like', "%{$search}%")
                        ->orWhereHas('room', fn ($r) => $r->where('room_number', 'like', "%{$search}%")->orWhere('room_name', 'like', "%{$search}%"));
                });
            })
            ->latest('id')
            ->get()
            ->map(fn (Booking $b) => [
                'id' => $b->id,
                'booking_ref' => $b->booking_ref,
                'guest_name' => $b->guest_name,
                'guest_email' => $b->guest_email,
                'guest_phone' => $b->guest_phone,
                'room_id' => $b->room_id,
                'room_number' => $b->room?->room_number,
                'room_name' => $b->room?->room_name,
                'room_type' => $b->room?->room_type,
                'destination' => $b->room?->destination,
                'check_in_date' => $b->check_in_date?->format('Y-m-d'),
                'check_out_date' => $b->check_out_date?->format('Y-m-d'),
                'total_nights' => $b->total_nights,
                'adults_count' => $b->adults_count,
                'children_count' => $b->children_count,
                'rooms_count' => $b->rooms_count,
                'total_amount' => (float) $b->total_amount,
                'booking_status' => $b->booking_status,
                'special_requests' => $b->special_requests,
                'booking_date' => $b->booking_date?->format('M d, Y H:i'),
                'payment' => $b->payment ? [
                    'id' => $b->payment->id,
                    'amount_paid' => (float) $b->payment->amount_paid,
                    'payment_method' => $b->payment->payment_method,
                    'payment_status' => $b->payment->payment_status,
                    'transaction_ref' => $b->payment->transaction_ref,
                ] : null,
            ]);

        $destinations = Room::query()
            ->select('destination')
            ->distinct()
            ->orderBy('destination')
            ->pluck('destination');

        return Inertia::render('admin/bookings', [
            'bookings' => $bookings,
            'destinations' => $destinations,
            'filters' => [
                'q' => $search,
                'status' => $status,
                'destination' => $destination,
            ],
        ]);
    }

    public function updateStatus(Request $request, Booking $booking): RedirectResponse
    {
        $validated = $request->validate([
            'booking_status' => ['required', Rule::in(['Pending', 'Confirmed', 'Checked-In', 'Checked-Out', 'Cancelled'])],
        ]);

        $booking->update([
            'booking_status' => $validated['booking_status'],
        ]);

        return back()->with('success', "Booking {$booking->booking_ref} marked as {$validated['booking_status']}.");
    }
}
