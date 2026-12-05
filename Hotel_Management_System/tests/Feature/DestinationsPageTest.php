<?php

namespace Tests\Feature;

use App\Models\Review;
use App\Models\Room;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DestinationsPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_destinations_page_renders_with_empty_database(): void
    {
        $response = $this->get(route('hotel.destinations'));

        $response->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('destinations/index')
            ->has('destinations', 0)
            ->where('stats.totalDestinations', 0)
            ->where('stats.totalRooms', 0)
            ->where('stats.startingPrice', 0)
            ->where('stats.avgRating', 5)
        );
    }

    public function test_destinations_page_passes_live_breakdown_and_signature_suites(): void
    {
        $ppRoom = Room::create([
            'room_number' => 'PP-101',
            'room_name' => 'Mekong Deluxe',
            'room_type' => 'Deluxe Room',
            'room_category' => 'room',
            'destination' => 'Phnom Penh',
            'price_per_night' => 120.00,
            'status' => 'Available',
            'image_path' => 'https://example.com/pp-room.jpg',
        ]);

        $ppSuite = Room::create([
            'room_number' => 'PP-1101',
            'room_name' => 'Mekong Anantara Suite',
            'room_type' => 'Anantara Suite',
            'room_category' => 'suite',
            'destination' => 'Phnom Penh',
            'price_per_night' => 420.00,
            'size_sqm' => 68,
            'is_featured' => true,
            'status' => 'Available',
            'image_path' => 'https://example.com/pp-suite.jpg',
        ]);

        Room::create([
            'room_number' => 'SR-101',
            'room_name' => 'Angkor Deluxe',
            'room_type' => 'Deluxe Room',
            'room_category' => 'room',
            'destination' => 'Siem Reap',
            'price_per_night' => 135.00,
            'status' => 'Available',
            'image_path' => 'https://example.com/sr-room.jpg',
        ]);

        Room::create([
            'room_number' => 'KEP-101',
            'room_name' => 'Kep Maintenance Villa',
            'room_type' => 'Presidential Suite',
            'room_category' => 'suite',
            'destination' => 'Kep',
            'price_per_night' => 500.00,
            'status' => 'Maintenance',
        ]);

        Review::create([
            'room_id' => $ppRoom->id,
            'guest_name' => 'Sophea',
            'rating' => 5,
            'comment' => 'Lovely river view',
            'is_approved' => true,
        ]);

        Review::create([
            'room_id' => $ppSuite->id,
            'guest_name' => 'Dara',
            'rating' => 4,
            'comment' => 'Spacious suite',
            'is_approved' => true,
        ]);

        Review::create([
            'room_id' => $ppRoom->id,
            'guest_name' => 'Hidden Review',
            'rating' => 1,
            'comment' => 'Not approved yet',
            'is_approved' => false,
        ]);

        $response = $this->get(route('hotel.destinations'));

        $response->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('destinations/index')
            ->has('destinations', 2)
            ->where('stats.totalDestinations', 2)
            ->where('stats.totalRooms', 3)
            ->where('stats.startingPrice', 120)
            ->where('stats.avgRating', 4.5)
            ->where('destinations.0.name', 'Phnom Penh')
            ->where('destinations.0.rooms_count', 2)
            ->where('destinations.0.standard_rooms_count', 1)
            ->where('destinations.0.suites_count', 1)
            ->where('destinations.0.starting_price', 120)
            ->where('destinations.0.avg_rating', 4.5)
            ->where('destinations.0.reviews_count', 2)
            ->where('destinations.0.signature_suite.id', $ppSuite->id)
            ->where('destinations.0.signature_suite.room_name', 'Mekong Anantara Suite')
            ->where('destinations.1.name', 'Siem Reap')
            ->where('destinations.1.signature_suite', null)
        );
    }
}
