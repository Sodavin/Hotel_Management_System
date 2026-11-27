<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminPaymentController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->input('q', ''));
        $status = $request->input('status', 'all');
        $branch = $request->session()->get('admin_branch', 'all');
        $hasBranch = $branch !== 'all';

        $payments = Payment::query()
            ->with('booking:id,booking_ref,guest_name,guest_email,room_id', 'booking.room:id,room_number,room_name,destination')
            ->when($hasBranch, fn ($q) => $q->whereHas('booking.room', fn ($r) => $r->where('destination', $branch)))
            ->when($status !== 'all', fn ($q) => $q->where('payment_status', $status))
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('transaction_ref', 'like', "%{$search}%")
                        ->orWhere('payment_method', 'like', "%{$search}%")
                        ->orWhereHas('booking', fn ($b) => $b->where('booking_ref', 'like', "%{$search}%")->orWhere('guest_name', 'like', "%{$search}%"));
                });
            })
            ->latest('id')
            ->get()
            ->map(fn (Payment $p) => [
                'id' => $p->id,
                'amount_paid' => (float) $p->amount_paid,
                'payment_method' => $p->payment_method,
                'payment_status' => $p->payment_status,
                'transaction_ref' => $p->transaction_ref,
                'payment_date' => $p->payment_date?->format('M d, Y H:i'),
                'booking_ref' => $p->booking?->booking_ref,
                'guest_name' => $p->booking?->guest_name,
                'guest_email' => $p->booking?->guest_email,
                'room_number' => $p->booking?->room?->room_number,
                'destination' => $p->booking?->room?->destination,
            ]);

        $summaryBase = Payment::query()
            ->when($hasBranch, fn ($q) => $q->whereHas('booking.room', fn ($r) => $r->where('destination', $branch)));

        $summary = [
            'paid' => (float) (clone $summaryBase)->where('payment_status', 'Paid')->sum('amount_paid'),
            'pending' => (float) (clone $summaryBase)->where('payment_status', 'Pending')->sum('amount_paid'),
            'refunded' => (float) (clone $summaryBase)->where('payment_status', 'Refunded')->sum('amount_paid'),
            'failed' => (float) (clone $summaryBase)->where('payment_status', 'Failed')->sum('amount_paid'),
        ];

        return Inertia::render('admin/payments', [
            'payments' => $payments,
            'summary' => $summary,
            'filters' => [
                'q' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function update(Request $request, Payment $payment): RedirectResponse
    {
        $validated = $request->validate([
            'payment_status' => ['required', Rule::in(['Paid', 'Pending', 'Refunded', 'Failed'])],
        ]);

        $payment->update([
            'payment_status' => $validated['payment_status'],
        ]);

        return back()->with('success', "Payment {$payment->transaction_ref} updated to {$validated['payment_status']}.");
    }
}
