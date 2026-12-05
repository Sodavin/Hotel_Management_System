<?php

namespace Tests\Feature;

use App\Models\Review;
use App\Models\Room;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AboutPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_about_page_renders_with_empty_database(): void
    {
        $response = $this->get(route('hotel.about'));

        $response->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('about/index')
            ->has('destinations', 0)
            ->where('stats.totalRooms', 0)
            ->where('stats.totalDestinations', 0)
            ->where('stats.avgRating', 5)
        );
    }

    public function test_about_page_passes_live_destinations_and_stats(): void
    {
        $phnomPenhRoom = Room::create([
            'room_number' => 'PP-101',
            'room_name' => 'Mekong Deluxe',
            'room_type' => 'Deluxe Room',
            'destination' => 'Phnom Penh',
            'price_per_night' => 140.00,
            'status' => 'Available',
            'image_path' => 'https://example.com/pp.jpg',
        ]);

        Room::create([
            'room_number' => 'SR-101',
            'room_name' => 'Angkor Suite',
            'room_type' => 'Junior Suite',
            'destination' => 'Siem Reap',
            'price_per_night' => 220.00,
            'status' => 'Available',
            'image_path' => 'https://example.com/sr.jpg',
        ]);

        Room::create([
            'room_number' => 'KEP-101',
            'room_name' => 'Kep Villa',
            'room_type' => 'Presidential Suite',
            'destination' => 'Kep',
            'price_per_night' => 400.00,
            'status' => 'Maintenance',
        ]);

        Review::create([
            'room_id' => $phnomPenhRoom->id,
            'guest_name' => 'Sophea',
            'rating' => 5,
            'comment' => 'Wonderful stay',
            'is_approved' => true,
        ]);

        Review::create([
            'room_id' => $phnomPenhRoom->id,
            'guest_name' => 'Dara',
            'rating' => 4,
            'comment' => 'Great hospitality',
            'is_approved' => true,
        ]);

        Review::create([
            'room_id' => $phnomPenhRoom->id,
            'guest_name' => 'Unapproved Guest',
            'rating' => 1,
            'comment' => 'Pending moderation',
            'is_approved' => false,
        ]);

        $response = $this->get(route('hotel.about'));

        $response->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('about/index')
            ->has('destinations', 2)
            ->where('stats.totalRooms', 2)
            ->where('stats.totalDestinations', 2)
            ->where('stats.avgRating', 4.5)
        );
    }
}
