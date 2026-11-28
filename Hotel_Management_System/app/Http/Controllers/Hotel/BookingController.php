<?php

namespace App\Http\Controllers\Hotel;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Payment;
use App\Models\Room;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    public function store(Request $request, Room $room): RedirectResponse
    {
        abort_if($room->status !== 'Available', 404);

        $maxAdults = max(1, (int) $room->max_adults);
        $maxChildren = max(0, (int) $room->max_children);

        $validated = $request->validate([
            'check_in_date'    => ['required', 'date', 'after_or_equal:today'],
            'check_out_date'   => ['required', 'date', 'after:check_in_date'],
            'adults_count'     => ['required', 'integer', 'min:1', "max:{$maxAdults}"],
            'children_count'   => ['nullable', 'integer', 'min:0', "max:{$maxChildren}"],
            'guest_name'       => ['required', 'string', 'max:100'],
            'guest_email'      => ['required', 'email', 'max:120'],
            'guest_phone'      => ['nullable', 'string', 'max:30'],
            'special_requests' => ['nullable', 'string', 'max:1000'],
            'payment_method'   => ['required', Rule::in(['ABA KHQR', 'Credit Card', 'Wing', 'Cash'])],
        ]);

        $checkIn = Carbon::parse($validated['check_in_date'])->startOfDay();
        $checkOut = Carbon::parse($validated['check_out_date'])->startOfDay();
        $totalNights = max(1, (int) $checkIn->diffInDays($checkOut));

        $hasOverlap = Booking::query()
            ->where('room_id', $room->id)
            ->whereIn('booking_status', ['Pending', 'Confirmed', 'Checked-In'])
            ->where('check_in_date', '<', $checkOut->toDateString())
            ->where('check_out_date', '>', $checkIn->toDateString())
            ->exists();

        if ($hasOverlap) {
            return back()->withErrors([
                'check_in_date' => 'This room is already reserved for some of the selected dates. Please choose different dates.',
            ]);
        }

        $totalAmount = round((float) $room->price_per_night * $totalNights, 2);
        $isPayAtHotel = $validated['payment_method'] === 'Cash';

        $booking = DB::transaction(function () use ($request, $room, $validated, $checkIn, $checkOut, $totalNights, $totalAmount, $isPayAtHotel) {
            $booking = Booking::create([
                'booking_ref'      => 'GS-' . now()->format('Ymd') . '-' . strtoupper(Str::random(4)),
                'user_id'          => $request->user()?->id,
                'room_id'          => $room->id,
                'guest_name'       => $validated['guest_name'],
                'guest_email'      => $validated['guest_email'],
                'guest_phone'      => $validated['guest_phone'] ?? null,
                'check_in_date'    => $checkIn->toDateString(),
                'check_out_date'   => $checkOut->toDateString(),
                'total_nights'     => $totalNights,
                'adults_count'     => (int) $validated['adults_count'],
                'children_count'   => (int) ($validated['children_count'] ?? 0),
                'rooms_count'      => 1,
                'total_amount'     => $totalAmount,
                'booking_status'   => $isPayAtHotel ? 'Pending' : 'Confirmed',
                'special_requests' => $validated['special_requests'] ?? null,
                'booking_date'     => now(),
            ]);

            Payment::create([
                'booking_id'      => $booking->id,
                'amount_paid'     => $totalAmount,
                'payment_method'  => $validated['payment_method'],
                'payment_status'  => $isPayAtHotel ? 'Pending' : 'Paid',
                'transaction_ref' => 'TXN-' . strtoupper(Str::random(10)),
                'payment_date'    => $isPayAtHotel ? null : now(),
            ]);

            return $booking;
        });

        // Allow guest users (not logged in) to view their receipt in this session
        $guestIds = $request->session()->get('guest_booking_ids', []);
        $guestIds[] = $booking->id;
        $request->session()->put('guest_booking_ids', array_unique($guestIds));

        return redirect()->route('bookings.receipt', $booking);
    }

    public function receipt(Request $request, Booking $booking): Response
    {
        $user = $request->user();
        $guestIds = $request->session()->get('guest_booking_ids', []);

        $isOwner = $user && $booking->user_id === $user->id;
        $isAdmin = $user && $user->isAdmin();
        $isGuestSessionOwner = in_array($booking->id, $guestIds, true);

        abort_unless($isOwner || $isAdmin || $isGuestSessionOwner, 403);

        $booking->load([
            'room:id,room_number,room_name,room_type,room_category,destination,price_per_night,size_sqm,amenities,image_path',
            'payment:id,booking_id,amount_paid,payment_method,payment_status,transaction_ref,payment_date',
        ]);

        return Inertia::render('bookings/receipt', [
            'booking' => [
                'id'               => $booking->id,
                'booking_ref'      => $booking->booking_ref,
                'guest_name'       => $booking->guest_name,
                'guest_email'      => $booking->guest_email,
                'guest_phone'      => $booking->guest_phone,
                'check_in_date'    => $booking->check_in_date?->format('M d, Y'),
                'check_out_date'   => $booking->check_out_date?->format('M d, Y'),
                'total_nights'     => $booking->total_nights,
                'adults_count'     => $booking->adults_count,
                'children_count'   => $booking->children_count,
                'total_amount'     => (float) $booking->total_amount,
                'booking_status'   => $booking->booking_status,
                'special_requests' => $booking->special_requests,
                'booking_date'     => $booking->booking_date?->format('M d, Y · H:i'),
                'room'             => $booking->room ? [
                    'id'              => $booking->room->id,
                    'room_number'     => $booking->room->room_number,
                    'room_name'       => $booking->room->room_name,
                    'room_type'       => $booking->room->room_type,
                    'room_category'   => $booking->room->room_category,
                    'destination'     => $booking->room->destination,
                    'price_per_night' => (float) $booking->room->price_per_night,
                    'size_sqm'        => $booking->room->size_sqm,
                    'amenities'       => $booking->room->amenities_list,
                    'image_path'      => $booking->room->image_path,
                ] : null,
                'payment'          => $booking->payment ? [
                    'amount_paid'     => (float) $booking->payment->amount_paid,
                    'payment_method'  => $booking->payment->payment_method,
                    'payment_status'  => $booking->payment->payment_status,
                    'transaction_ref' => $booking->payment->transaction_ref,
                    'payment_date'    => $booking->payment->payment_date?->format('M d, Y · H:i'),
                ] : null,
            ],
        ]);
    }
}
