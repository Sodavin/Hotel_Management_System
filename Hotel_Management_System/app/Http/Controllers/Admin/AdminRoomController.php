<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Room;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class AdminRoomController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->input('q', ''));
        $branch = $request->session()->get('admin_branch', 'all');
        $destination = $branch !== 'all'
            ? $branch
            : $request->input('destination', 'all');
        $category = $request->input('category', 'all');
        $status = $request->input('status', 'all');

        $today = now()->toDateString();

        $rooms = Room::query()
            ->withCount('bookings')
            ->with([
                'bookings' => fn ($q) => $q
                    ->whereIn('booking_status', ['Pending', 'Confirmed', 'Checked-In'])
                    ->whereDate('check_out_date', '>', $today)
                    ->orderBy('check_in_date')
                    ->select('id', 'room_id', 'booking_ref', 'guest_name', 'check_in_date', 'check_out_date', 'booking_status'),
            ])
            ->when($destination !== 'all', fn ($q) => $q->where('destination', $destination))
            ->when($category !== 'all', fn ($q) => $q->where('room_category', $category))
            ->when($status !== 'all', fn ($q) => $q->where('status', $status))
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('room_number', 'like', "%{$search}%")
                        ->orWhere('room_name', 'like', "%{$search}%")
                        ->orWhere('room_type', 'like', "%{$search}%")
                        ->orWhere('destination', 'like', "%{$search}%");
                });
            })
            ->orderBy('destination')
            ->orderBy('room_category')
            ->orderBy('room_number')
            ->get()
            ->map(function (Room $room) use ($today) {
                $upcoming = $room->bookings;
                $current = $upcoming->first(fn ($b) => $b->check_in_date->format('Y-m-d') <= $today && $b->check_out_date->format('Y-m-d') > $today);
                $next = $upcoming->first(fn ($b) => $b->check_in_date->format('Y-m-d') > $today);

                return [
                    'id' => $room->id,
                    'room_number' => $room->room_number,
                    'room_name' => $room->room_name,
                    'room_type' => $room->room_type,
                    'room_category' => $room->room_category,
                    'destination' => $room->destination,
                    'price_per_night' => (float) $room->price_per_night,
                    'max_adults' => $room->max_adults,
                    'max_children' => $room->max_children,
                    'size_sqm' => $room->size_sqm,
                    'amenities' => $room->amenities ?? '',
                    'image_path' => $room->image_path ?? '',
                    'images' => $room->images ?? [],
                    'status' => $room->status,
                    'description' => $room->description ?? '',
                    'is_featured' => $room->is_featured,
                    'bookings_count' => (int) $room->bookings_count,
                    'current_booking' => $current ? [
                        'booking_ref' => $current->booking_ref,
                        'guest_name' => $current->guest_name,
                        'check_in_date' => $current->check_in_date->format('Y-m-d'),
                        'check_out_date' => $current->check_out_date->format('Y-m-d'),
                        'booking_status' => $current->booking_status,
                    ] : null,
                    'next_booking' => $next ? [
                        'booking_ref' => $next->booking_ref,
                        'guest_name' => $next->guest_name,
                        'check_in_date' => $next->check_in_date->format('Y-m-d'),
                        'check_out_date' => $next->check_out_date->format('Y-m-d'),
                        'booking_status' => $next->booking_status,
                    ] : null,
                ];
            });

        $destinations = Room::query()
            ->select('destination')
            ->distinct()
            ->orderBy('destination')
            ->pluck('destination');

        $roomTypes = Room::query()
            ->select('room_type')
            ->distinct()
            ->orderBy('room_type')
            ->pluck('room_type');

        $existingRoomNumbers = Room::pluck('room_number');

        return Inertia::render('admin/rooms', [
            'rooms' => $rooms,
            'destinations' => $destinations,
            'roomTypes' => $roomTypes,
            'existingRoomNumbers' => $existingRoomNumbers,
            'filters' => [
                'q' => $search,
                'destination' => $destination,
                'category' => $category,
                'status' => $status,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateRoom($request);
        $validated = $this->handleImageUpload($request, $validated);

        Room::create($validated);

        return back()->with('success', "Room {$validated['room_number']} created.");
    }

    public function update(Request $request, Room $room): RedirectResponse
    {
        $validated = $this->validateRoom($request, $room->id);
        $validated = $this->handleImageUpload($request, $validated, $room->image_path ?? null);

        $room->update($validated);

        return back()->with('success', "Room {$room->room_number} updated.");
    }

    public function destroy(Room $room): RedirectResponse
    {
        $hasActiveBookings = $room->bookings()
            ->whereIn('booking_status', ['Pending', 'Confirmed', 'Checked-In'])
            ->exists();

        if ($hasActiveBookings) {
            return back()->with('error', "Cannot delete {$room->room_number} while it has active bookings.");
        }

        $number = $room->room_number;
        $room->delete();

        return back()->with('success', "Room {$number} deleted.");
    }

    /**
     * @return array<string, mixed>
     */
    private function validateRoom(Request $request, ?int $ignoreId = null): array
    {
        $data = $request->validate([
            'room_number' => ['required', 'string', 'max:20', Rule::unique('rooms', 'room_number')->ignore($ignoreId)],
            'room_name' => ['required', 'string', 'max:100'],
            'room_type' => ['required', 'string', 'max:80'],
            'room_category' => ['required', Rule::in(['room', 'suite'])],
            'destination' => ['required', 'string', 'max:60'],
            'price_per_night' => ['required', 'numeric', 'min:1', 'max:50000'],
            'max_adults' => ['required', 'integer', 'min:1', 'max:12'],
            'max_children' => ['required', 'integer', 'min:0', 'max:10'],
            'size_sqm' => ['nullable', 'integer', 'min:10', 'max:2000'],
            'amenities' => ['nullable', 'string'],
            'image_path' => ['nullable', 'string', 'max:500'],
            'image' => ['nullable', 'image', 'max:5120'],
            'status' => ['required', Rule::in(['Available', 'Booked', 'Maintenance'])],
            'description' => ['nullable', 'string'],
            'is_featured' => ['boolean'],
        ]);

        // Remove the raw 'image' file field from validated data (not a DB column)
        unset($data['image']);

        return $data;
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function handleImageUpload(Request $request, array $data, ?string $existingPath = null): array
    {
        if ($request->hasFile('image') && $request->file('image')->isValid()) {
            $file = $request->file('image');

            if (config('filesystems.default') === 's3') {
                $path = Storage::disk('s3')->putFile('rooms', $file, 'public');
                if ($path === false) {
                    throw ValidationException::withMessages([
                        'image' => 'Failed to upload image to cloud storage.',
                    ]);
                }
                $data['image_path'] = Storage::disk('s3')->url($path);
            } else {
                $targetDir = public_path('images/rooms');
                if ((! is_dir($targetDir) && ! @mkdir($targetDir, 0755, true)) || ! is_writable($targetDir)) {
                    throw ValidationException::withMessages([
                        'image' => 'Local image upload is unavailable on a read-only filesystem. Configure S3 storage or provide an image URL.',
                    ]);
                }

                $filename = uniqid('room_', true).'.'.$file->getClientOriginalExtension();
                $file->move($targetDir, $filename);
                $data['image_path'] = '/images/rooms/'.$filename;
            }
        }

        if (! empty($data['image_path'])) {
            $data['images'] = [$data['image_path']];
        } elseif ($existingPath) {
            $data['image_path'] = $existingPath;
            $data['images'] = [$existingPath];
        }

        return $data;
    }
}
