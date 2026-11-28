<?php

namespace App\Http\Controllers\Hotel;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

class UserBookingController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->input('status', 'all');

        return Inertia::render('bookings/index', [
            'bookings' => $this->userBookings($request->user()->id, $status),
            'filters'  => ['status' => $status],
        ]);
    }

    public function drawer(Request $request): JsonResponse
    {
        return response()->json([
            'bookings' => $this->userBookings($request->user()->id),
        ]);
    }

    private function userBookings(int $userId, string $status = 'all'): Collection
    {
        return Booking::query()
            ->where('user_id', $userId)
            ->with([
                'room:id,room_number,room_name,room_type,destination,size_sqm,amenities,image_path,images',
                'payment:id,booking_id,amount_paid,payment_method,payment_status,transaction_ref',
            ])
            ->when($status !== 'all', fn ($q) => $q->where('booking_status', $status))
            ->latest('id')
            ->get()
            ->map(function (Booking $b) {
                $imagePath = $b->room?->image_path ?? ($b->room?->images[0] ?? null);

                return [
                    'id'               => $b->id,
                    'booking_ref'      => $b->booking_ref,
                    'room_number'      => $b->room?->room_number,
                    'room_name'        => $b->room?->room_name,
                    'room_type'        => $b->room?->room_type,
                    'destination'      => $b->room?->destination,
                    'size_sqm'         => $b->room?->size_sqm,
                    'amenities'        => $b->room?->amenities_list ?? [],
                    'image_path'       => $imagePath,
                    'check_in_date'    => $b->check_in_date?->format('Y-m-d'),
                    'check_out_date'   => $b->check_out_date?->format('Y-m-d'),
                    'total_nights'     => $b->total_nights,
                    'adults_count'     => $b->adults_count,
                    'children_count'   => $b->children_count,
                    'total_amount'     => (float) $b->total_amount,
                    'booking_status'   => $b->booking_status,
                    'special_requests' => $b->special_requests,
                    'booking_date'     => $b->booking_date?->format('M d, Y'),
                    'payment'          => $b->payment ? [
                        'amount_paid'     => (float) $b->payment->amount_paid,
                        'payment_method'  => $b->payment->payment_method,
                        'payment_status'  => $b->payment->payment_status,
                        'transaction_ref' => $b->payment->transaction_ref,
                    ] : null,
                ];
            });
    }

    public function cancel(Request $request, Booking $booking): RedirectResponse
    {
        abort_unless($booking->user_id === $request->user()->id, 403);

        if (! in_array($booking->booking_status, ['Pending', 'Confirmed'], true)) {
            return back()->with('error', 'Only pending or confirmed bookings can be cancelled.');
        }

        $booking->update([
            'booking_status' => 'Cancelled',
        ]);

        return back()->with('success', "Booking {$booking->booking_ref} has been cancelled.");
    }
}
