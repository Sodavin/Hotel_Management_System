<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Payment;
use App\Models\Review;
use App\Models\Room;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class GrandStayHotelSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Migrate Users with Bcrypt Hashed Passwords
        $users = [
            [
                'id' => 1,
                'name' => 'Master Administrator',
                'full_name' => 'Master Administrator',
                'email' => 'admin@grandstay.com',
                'password' => Hash::make('admin123'),
                'phone' => '+855 23 999 888',
                'role' => 'Admin',
                'email_verified_at' => now(),
            ],
            [
                'id' => 2,
                'name' => 'John Doe',
                'full_name' => 'John Doe',
                'email' => 'john@example.com',
                'password' => Hash::make('123456'),
                'phone' => '+855 12 345 678',
                'role' => 'Customer',
                'email_verified_at' => now(),
            ],
            [
                'id' => 3,
                'name' => 'Sophea Chan',
                'full_name' => 'Sophea Chan',
                'email' => 'sophea.chan@gmail.com',
                'password' => Hash::make('123456'),
                'phone' => '+855 77 123 456',
                'role' => 'Customer',
                'email_verified_at' => now(),
            ],
            [
                'id' => 4,
                'name' => 'dave',
                'full_name' => 'dave',
                'email' => 'dave@gmail.com',
                'password' => Hash::make('dave123'),
                'phone' => '012345678',
                'role' => 'Customer',
                'email_verified_at' => now(),
            ],
        ];

        foreach ($users as $userData) {
            User::updateOrCreate(['id' => $userData['id']], $userData);
        }

        // 2. Migrate All 13 Rooms with High-Quality Photos
        $rooms = [
            [
                'id' => 1,
                'room_number' => 'PP-101',
                'room_name' => 'Premier Mekong Riverview Suite',
                'room_type' => 'Suite',
                'destination' => 'Phnom Penh',
                'price_per_night' => 185.00,
                'max_adults' => 2,
                'max_children' => 1,
                'amenities' => 'WiFi, Pool, AC, Balcony, River View, Breakfast, Smart TV, Mini Bar',
                'image_path' => 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Panoramic views overlooking the Tonle Sap and Mekong rivers with private sunrise balcony and complimentary luxury breakfast.',
                'is_featured' => true,
            ],
            [
                'id' => 2,
                'room_number' => 'PP-102',
                'room_name' => 'Deluxe Urban King Room',
                'room_type' => 'Deluxe',
                'destination' => 'Phnom Penh',
                'price_per_night' => 115.00,
                'max_adults' => 2,
                'max_children' => 0,
                'amenities' => 'WiFi, AC, City View, Smart TV, Rainfall Shower, Workspace',
                'image_path' => 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Sophisticated urban sanctuary in the heart of Phnom Penh near the Royal Palace, perfect for business or leisure.',
                'is_featured' => false,
            ],
            [
                'id' => 3,
                'room_number' => 'PP-103',
                'room_name' => 'Grand Presidential Penthouse',
                'room_type' => 'Presidential',
                'destination' => 'Phnom Penh',
                'price_per_night' => 460.00,
                'max_adults' => 4,
                'max_children' => 2,
                'amenities' => 'WiFi, Infinity Pool, Jacuzzi, Private Butler, Lounge, Bar, Dining Area, Helipad Access',
                'image_path' => 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Ultra-luxurious multi-room penthouse with dedicated concierge, 360-degree skyline views, and personal cocktail bar.',
                'is_featured' => true,
            ],
            [
                'id' => 4,
                'room_number' => 'SR-201',
                'room_name' => 'Angkor Heritage Garden Villa',
                'room_type' => 'Suite',
                'destination' => 'Siem Reap',
                'price_per_night' => 230.00,
                'max_adults' => 3,
                'max_children' => 2,
                'amenities' => 'WiFi, Private Garden, Pool, AC, Temple Shuttles, Breakfast, Bicycle Rental',
                'image_path' => 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Secluded tropical villa surrounded by lush flora, minutes away from Angkor Wat with private shuttle included.',
                'is_featured' => true,
            ],
            [
                'id' => 5,
                'room_number' => 'SR-202',
                'room_name' => 'Khmer Silk Deluxe Suite',
                'room_type' => 'Deluxe',
                'destination' => 'Siem Reap',
                'price_per_night' => 135.00,
                'max_adults' => 2,
                'max_children' => 1,
                'amenities' => 'WiFi, AC, Silk Bathrobes, Bathtub, Garden View, Coffee Maker',
                'image_path' => 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Hand-woven Khmer silk decor, oversized marble bathtub, and tranquil pool views in central Siem Reap.',
                'is_featured' => false,
            ],
            [
                'id' => 6,
                'room_number' => 'SR-203',
                'room_name' => 'Royal Bopha Pool Pavilion',
                'room_type' => 'Presidential',
                'destination' => 'Siem Reap',
                'price_per_night' => 380.00,
                'max_adults' => 4,
                'max_children' => 2,
                'amenities' => 'WiFi, Private Lap Pool, Outdoor Rainshower, Chef on Demand, Spa Access',
                'image_path' => 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Exclusive royal pavilion featuring private courtyard pool, teak wood finishes, and tailored spa therapies.',
                'is_featured' => true,
            ],
            [
                'id' => 7,
                'room_number' => 'SHV-301',
                'room_name' => 'Oceanfront Sunset Bungalow',
                'room_type' => 'Suite',
                'destination' => 'Sihanoukville',
                'price_per_night' => 215.00,
                'max_adults' => 2,
                'max_children' => 1,
                'amenities' => 'WiFi, Direct Beach Access, Sundeck, AC, Snorkeling Gear, Cocktails',
                'image_path' => 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Wake up to turquoise waves and step right onto warm white sands from your private seaside deck.',
                'is_featured' => true,
            ],
            [
                'id' => 8,
                'room_number' => 'SHV-302',
                'room_name' => 'Island Azure Deluxe',
                'room_type' => 'Deluxe',
                'destination' => 'Sihanoukville',
                'price_per_night' => 125.00,
                'max_adults' => 2,
                'max_children' => 0,
                'amenities' => 'WiFi, Sea View, Balcony, AC, Mini Fridge, Breakfast',
                'image_path' => 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Modern coastal room with soothing sea breeze and expansive views of the Gulf of Thailand.',
                'is_featured' => false,
            ],
            [
                'id' => 9,
                'room_number' => 'KPT-401',
                'room_name' => 'Riverside Plantation Suite',
                'room_type' => 'Suite',
                'destination' => 'Kampot',
                'price_per_night' => 145.00,
                'max_adults' => 2,
                'max_children' => 2,
                'amenities' => 'WiFi, River Kayaks, Pepper Farm Tour, AC, Organic Breakfast',
                'image_path' => 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Peaceful retreat along the Kampot river with mountain backdrops, fresh fruit orchards, and complimentary kayaking.',
                'is_featured' => false,
            ],
            [
                'id' => 10,
                'room_number' => 'KPT-402',
                'room_name' => 'Bokor Mist Chalet',
                'room_type' => 'Standard',
                'destination' => 'Kampot',
                'price_per_night' => 90.00,
                'max_adults' => 2,
                'max_children' => 1,
                'amenities' => 'WiFi, Mountain View, AC, Tea Kettle, Balcony',
                'image_path' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Charming wooden chalet nestled near Mount Bokor with fresh mountain air and scenic hiking trails.',
                'is_featured' => false,
            ],
            [
                'id' => 11,
                'room_number' => 'BTB-501',
                'room_name' => 'Colonial Heritage Residence',
                'room_type' => 'Deluxe',
                'destination' => 'Battambang',
                'price_per_night' => 110.00,
                'max_adults' => 2,
                'max_children' => 1,
                'amenities' => 'WiFi, French Architecture, High Ceilings, AC, Breakfast, Coffee Bar',
                'image_path' => 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Restored French colonial residence blending vintage charm with 21st-century comfort and Battambang art scene.',
                'is_featured' => false,
            ],
            [
                'id' => 12,
                'room_number' => 'KEP-601',
                'room_name' => 'Crab Market Oceanview Villa',
                'room_type' => 'Suite',
                'destination' => 'Kep',
                'price_per_night' => 165.00,
                'max_adults' => 3,
                'max_children' => 2,
                'amenities' => 'WiFi, Seafood Dining, Infinity Pool, AC, Sunset Deck, Crab Market Shuttle',
                'image_path' => 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Hillside villa overlooking the Kep shoreline and Rabbit Island, famed for romantic sunsets and fresh Kampot pepper crab.',
                'is_featured' => true,
            ],
            [
                'id' => 13,
                'room_number' => 'PP-104',
                'room_name' => 'Phnom Penh Classic Comfort Room',
                'room_type' => 'Standard',
                'destination' => 'Phnom Penh',
                'price_per_night' => 85.00,
                'max_adults' => 2,
                'max_children' => 0,
                'amenities' => 'WiFi, AC, Work Desk, Smart TV, Rainfall Shower',
                'image_path' => 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
                ],
                'status' => 'Available',
                'description' => 'Convenient and comfortable city retreat near riverside promenade, markets, and prime dining.',
                'is_featured' => false,
            ],
        ];

        foreach ($rooms as $roomData) {
            Room::updateOrCreate(['id' => $roomData['id']], $roomData);
        }

        // 3. Migrate Bookings
        $booking = Booking::updateOrCreate(
            ['booking_ref' => 'GST-2026-8941'],
            [
                'id' => 1,
                'user_id' => 2,
                'room_id' => 6,
                'guest_name' => 'John Doe',
                'guest_email' => 'john@example.com',
                'guest_phone' => '+855 12 345 678',
                'check_in_date' => '2026-11-12',
                'check_out_date' => '2026-11-15',
                'total_nights' => 3,
                'adults_count' => 2,
                'children_count' => 0,
                'rooms_count' => 1,
                'total_amount' => 1140.00,
                'booking_status' => 'Cancelled',
                'special_requests' => 'Quiet room away from elevator, extra towels.',
                'booking_date' => '2026-11-12 13:26:48',
            ]
        );

        // 4. Migrate Payments
        Payment::updateOrCreate(
            ['id' => 1],
            [
                'booking_id' => $booking->id,
                'amount_paid' => 1140.00,
                'payment_method' => 'ABA KHQR',
                'payment_status' => 'Paid',
                'transaction_ref' => 'TXN-ABA-982138',
                'payment_date' => '2026-11-12 13:26:48',
            ]
        );

        // 5. Add Sample Real-World Hotel Guest Reviews
        $reviews = [
            [
                'user_id' => 3,
                'room_id' => 1,
                'guest_name' => 'Sophea Chan',
                'rating' => 5,
                'comment' => 'The sunrise balcony overlooking the Mekong river was breathtaking! Outstanding staff hospitality and comfortable bedding.',
                'is_approved' => true,
            ],
            [
                'user_id' => 2,
                'room_id' => 4,
                'guest_name' => 'John Doe',
                'rating' => 5,
                'comment' => 'Angkor Heritage Garden Villa was magical. So peaceful, lush greenery, and the temple shuttle made our trip so easy.',
                'is_approved' => true,
            ],
            [
                'user_id' => 4,
                'room_id' => 12,
                'guest_name' => 'dave',
                'rating' => 5,
                'comment' => 'Best sunset view in Kep! The fresh crab dinner at the nearby market was delicious. Highly recommend staying here.',
                'is_approved' => true,
            ],
        ];

        foreach ($reviews as $rev) {
            Review::create($rev);
        }
    }
}
