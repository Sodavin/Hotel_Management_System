<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminReviewController extends Controller
{
    public function index(Request $request): Response
    {
        $filter = $request->input('status', 'all');
        $branch = $request->session()->get('admin_branch', 'all');

        $reviews = Review::query()
            ->with('room:id,room_number,room_name,destination')
            ->when($branch !== 'all', fn ($q) => $q->whereHas('room', fn ($r) => $r->where('destination', $branch)))
            ->when($filter === 'approved', fn ($q) => $q->where('is_approved', true))
            ->when($filter === 'pending', fn ($q) => $q->where('is_approved', false))
            ->latest('id')
            ->get()
            ->map(fn (Review $r) => [
                'id' => $r->id,
                'guest_name' => $r->guest_name,
                'rating' => (int) $r->rating,
                'comment' => $r->comment,
                'is_approved' => (bool) $r->is_approved,
                'room_number' => $r->room?->room_number,
                'room_name' => $r->room?->room_name,
                'destination' => $r->room?->destination,
                'created_at' => $r->created_at?->format('M d, Y'),
            ]);

        return Inertia::render('admin/reviews', [
            'reviews' => $reviews,
            'filters' => [
                'status' => $filter,
            ],
        ]);
    }

    public function toggleApproval(Review $review): RedirectResponse
    {
        $review->update([
            'is_approved' => ! $review->is_approved,
        ]);

        $state = $review->is_approved ? 'approved' : 'hidden';

        return back()->with('success', "Review by {$review->guest_name} {$state}.");
    }

    public function destroy(Review $review): RedirectResponse
    {
        $review->delete();

        return back()->with('success', 'Review deleted.');
    }
}
