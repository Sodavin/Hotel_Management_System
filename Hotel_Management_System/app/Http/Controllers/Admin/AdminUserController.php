<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminUserController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->input('q', ''));
        $role = $request->input('role', 'all');

        $users = User::query()
            ->withCount(['bookings', 'reviews'])
            ->when($role !== 'all', fn ($q) => $q->where('role', $role))
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('name', 'like', "%{$search}%")
                        ->orWhere('full_name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%");
                });
            })
            ->orderByDesc('role')
            ->orderBy('id')
            ->get()
            ->map(fn (User $u) => [
                'id' => $u->id,
                'name' => $u->full_name ?: $u->name,
                'email' => $u->email,
                'phone' => $u->phone,
                'role' => $u->role,
                'verified' => (bool) $u->email_verified_at,
                'bookings_count' => (int) $u->bookings_count,
                'reviews_count' => (int) $u->reviews_count,
                'created_at' => $u->created_at?->format('M d, Y'),
            ]);

        return Inertia::render('admin/users', [
            'users' => $users,
            'filters' => [
                'q' => $search,
                'role' => $role,
            ],
        ]);
    }

    public function updateRole(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'role' => ['required', Rule::in(['Admin', 'Customer'])],
        ]);

        if ($user->id === $request->user()->id && $validated['role'] !== 'Admin') {
            return back()->with('error', 'You cannot remove your own Admin role.');
        }

        $user->update(['role' => $validated['role']]);

        return back()->with('success', "{$user->email} is now {$validated['role']}.");
    }
}
