<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Payment;
use App\Models\Review;
use App\Models\Room;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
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

        // 2. Seed Rooms & Suites across all 6 destinations:
        //    - All 6 destinations share the 4 Room types and 3 default Suite types.
        //    - Each destination also has 1 exclusive Suite type (6 exclusive types = 9 total Suite types).
        //    - Preserved IDs: 1 (PP Deluxe), 4 (SR Junior Suite), 6 (SR Junior Balcony Suite), 12 (KEP Two Bedroom Presidential Suite).
        $destinationsConfig = [
            'Phnom Penh' => [
                'prefix' => 'PP',
                'label' => 'Mekong',
                'room_context' => 'near the Mekong river and Royal Palace in Phnom Penh',
                'price_offset' => 0,
                'ids' => [
                    'Deluxe Room' => 1,
                    'Premium Room' => 2,
                    'Premium Balcony Room' => 3,
                    'Grand Premium Room' => 13,
                ],
                'exclusive' => [
                    'id' => 14,
                    'room_number' => 'PP-1101',
                    'room_name' => 'Mekong Anantara Suite',
                    'room_type' => 'Anantara Suite',
                    'price_per_night' => 420.00,
                    'max_adults' => 3,
                    'max_children' => 2,
                    'size_sqm' => 68,
                    'amenities' => 'WiFi, AC, Grand Living Room, River View, King Bed, Plunge Pool, Smart TV, Marble Bathroom, Butler Service, Minibar',
                    'image_path' => 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                    'images' => [
                        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
                    ],
                    'description' => 'Exclusive to Phnom Penh — a grand 68 sqm signature suite with an expansive separate living room, Mekong river panoramas, and bespoke concierge service.',
                    'is_featured' => true,
                ],
            ],
            'Siem Reap' => [
                'prefix' => 'SR',
                'label' => 'Angkor',
                'room_context' => 'minutes from the Angkor Heritage temples in Siem Reap',
                'price_offset' => 10,
                'ids' => [
                    'Junior Suite' => 4,
                    'Junior Twin Suite' => 5,
                    'Junior Balcony Suite' => 6,
                ],
                'exclusive' => [
                    'id' => 15,
                    'room_number' => 'SR-901',
                    'room_name' => 'Angkor One Bedroom Courtyard Suite',
                    'room_type' => 'One Bedroom Courtyard Suite',
                    'price_per_night' => 275.00,
                    'max_adults' => 2,
                    'max_children' => 1,
                    'size_sqm' => 55,
                    'amenities' => 'WiFi, AC, Courtyard Garden View, Separate Living Room, King Bed, Temple Shuttles, Smart TV, Marble Bathroom, Minibar',
                    'image_path' => 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
                    'images' => [
                        'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
                        'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
                    ],
                    'description' => 'Exclusive to Siem Reap — a tranquil 55 sqm suite wrapping around a lush private tropical courtyard near Angkor Wat.',
                    'is_featured' => true,
                ],
            ],
            'Sihanoukville' => [
                'prefix' => 'SHV',
                'label' => 'Coastal',
                'room_context' => 'overlooking the turquoise Gulf of Thailand in Sihanoukville',
                'price_offset' => 15,
                'ids' => [
                    'Junior Suite' => 8,
                ],
                'exclusive' => [
                    'id' => 7,
                    'room_number' => 'SHV-801',
                    'room_name' => 'Ream One Bedroom Suite',
                    'room_type' => 'One Bedroom Suite',
                    'price_per_night' => 255.00,
                    'max_adults' => 2,
                    'max_children' => 1,
                    'size_sqm' => 53,
                    'amenities' => 'WiFi, AC, Separate Living Room, King Bed, Direct Beach Access, Smart TV, Marble Bathroom, Minibar',
                    'image_path' => 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
                    'images' => [
                        'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
                        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
                    ],
                    'description' => 'Exclusive to Sihanoukville — a distinct bedroom and separate living room across 53 sqm of coastal elegance with direct beach access.',
                    'is_featured' => true,
                ],
            ],
            'Kampot' => [
                'prefix' => 'KPT',
                'label' => 'Riverside',
                'room_context' => 'along the Kampot river with Bokor mountain backdrops',
                'price_offset' => -5,
                'ids' => [
                    'Junior Suite' => 10,
                ],
                'exclusive' => [
                    'id' => 9,
                    'room_number' => 'KPT-1001',
                    'room_name' => 'Pepper Trail Premium One Bedroom Suite',
                    'room_type' => 'Premium One Bedroom Suite',
                    'price_per_night' => 340.00,
                    'max_adults' => 2,
                    'max_children' => 2,
                    'size_sqm' => 60,
                    'amenities' => 'WiFi, AC, River View, Separate Living Room, King Bed, Plunge Pool, Smart TV, Marble Bathroom, Butler Service',
                    'image_path' => 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
                    'images' => [
                        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
                        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
                    ],
                    'description' => 'Exclusive to Kampot — a 60 sqm premium suite overlooking the Kampot river and pepper-covered hills with dedicated butler service and a plunge pool terrace.',
                    'is_featured' => true,
                ],
            ],
            'Battambang' => [
                'prefix' => 'BTB',
                'label' => 'Heritage',
                'room_context' => 'in Battambang\'s restored French colonial quarter',
                'price_offset' => -10,
                'ids' => [],
                'exclusive' => [
                    'id' => 11,
                    'room_number' => 'BTB-1201',
                    'room_name' => 'Battambang Presidential Suite',
                    'room_type' => 'Presidential Suite',
                    'price_per_night' => 560.00,
                    'max_adults' => 4,
                    'max_children' => 2,
                    'size_sqm' => 120,
                    'amenities' => 'WiFi, AC, 7 Balconies, Grand Piano, Private Dining, Butler Service, Plunge Pool, Cinema Room, Espresso Bar',
                    'image_path' => 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
                    'images' => [
                        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
                        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                    ],
                    'description' => 'Exclusive to Battambang — an opulent 120 sqm landmark residence with seven private balconies, a grand piano, and bespoke butler service.',
                    'is_featured' => true,
                ],
            ],
            'Kep' => [
                'prefix' => 'KEP',
                'label' => 'Shoreline',
                'room_context' => 'overlooking the Kep shoreline and Rabbit Island',
                'price_offset' => 5,
                'ids' => [],
                'exclusive' => [
                    'id' => 12,
                    'room_number' => 'KEP-1301',
                    'room_name' => 'Kep Two Bedroom Presidential Suite',
                    'room_type' => 'Two Bedroom Presidential Suite',
                    'price_per_night' => 680.00,
                    'max_adults' => 4,
                    'max_children' => 2,
                    'size_sqm' => 160,
                    'amenities' => 'WiFi, AC, Two Master Bedrooms, Infinity Pool, Seafood Dining, Sunset Deck, Crab Market Shuttle, Butler Service, Private Cinema',
                    'image_path' => 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
                    'images' => [
                        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
                        'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
                    ],
                    'description' => 'Exclusive to Kep — our grandest 160 sqm residence with two master bedrooms, an infinity pool overlooking the Kep shoreline, and fresh Kampot pepper crab dining.',
                    'is_featured' => true,
                ],
            ],
        ];

        $sharedTemplates = [
            // 4 Room types (available in every destination)
            [
                'code' => '101',
                'room_type' => 'Deluxe Room',
                'room_category' => 'room',
                'base_price' => 115.00,
                'max_adults' => 2,
                'max_children' => 1,
                'size_sqm' => 32,
                'amenities' => 'WiFi, AC, Courtyard View, Smart TV, Rainfall Shower, Workspace',
                'image_path' => 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                ],
                'description_tpl' => 'A refined 32 sqm retreat %s. Ideal for couples seeking restful, elegant comfort.',
                'is_featured' => false,
            ],
            [
                'code' => '201',
                'room_type' => 'Premium Room',
                'room_category' => 'room',
                'base_price' => 145.00,
                'max_adults' => 2,
                'max_children' => 0,
                'size_sqm' => 38,
                'amenities' => 'WiFi, AC, Scenic View, Smart TV, Rainfall Shower, Minibar, Workspace',
                'image_path' => 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
                ],
                'description_tpl' => 'A spacious 38 sqm room %s, featuring bespoke linen and an elegant marble bathroom.',
                'is_featured' => false,
            ],
            [
                'code' => '301',
                'room_type' => 'Premium Balcony Room',
                'room_category' => 'room',
                'base_price' => 175.00,
                'max_adults' => 2,
                'max_children' => 1,
                'size_sqm' => 40,
                'amenities' => 'WiFi, AC, French Balcony, Scenic View, Smart TV, Rainfall Shower, Minibar',
                'image_path' => 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                ],
                'description_tpl' => 'Step onto your own French balcony %s. This 40 sqm room pairs refined interiors with fresh open-air living.',
                'is_featured' => true,
            ],
            [
                'code' => '401',
                'room_type' => 'Grand Premium Room',
                'room_category' => 'room',
                'base_price' => 195.00,
                'max_adults' => 2,
                'max_children' => 1,
                'size_sqm' => 48,
                'amenities' => 'WiFi, AC, Corner Views, Sofa Lounge, Smart TV, Rainfall Shower, Minibar, Espresso',
                'image_path' => 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
                ],
                'description_tpl' => 'Our most expansive room category at 48 sqm %s — a generous corner layout with plush sofa and premium amenities.',
                'is_featured' => false,
            ],
            // 3 Default Suite types (available in every destination)
            [
                'code' => '501',
                'room_type' => 'Junior Suite',
                'room_category' => 'suite',
                'base_price' => 195.00,
                'max_adults' => 2,
                'max_children' => 1,
                'size_sqm' => 53,
                'amenities' => 'WiFi, AC, Open-Plan Living, King Bed, Smart TV, Marble Bathroom, Minibar',
                'image_path' => 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
                ],
                'description_tpl' => 'An open-plan 53 sqm suite %s. King bed, generous seating area and a marble bathroom make this the ideal suite experience.',
                'is_featured' => true,
            ],
            [
                'code' => '601',
                'room_type' => 'Junior Twin Suite',
                'room_category' => 'suite',
                'base_price' => 195.00,
                'max_adults' => 2,
                'max_children' => 1,
                'size_sqm' => 53,
                'amenities' => 'WiFi, AC, Twin Beds, Open-Plan Living, Smart TV, Marble Bathroom, Minibar',
                'image_path' => 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
                ],
                'description_tpl' => 'Identical in size and elegance to the Junior Suite %s, configured with twin beds for two guests sharing.',
                'is_featured' => false,
            ],
            [
                'code' => '701',
                'room_type' => 'Junior Balcony Suite',
                'room_category' => 'suite',
                'base_price' => 225.00,
                'max_adults' => 2,
                'max_children' => 1,
                'size_sqm' => 53,
                'amenities' => 'WiFi, AC, French Balcony, King Bed, Open-Plan Living, Smart TV, Marble Bathroom, Minibar',
                'image_path' => 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
                'images' => [
                    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
                ],
                'description_tpl' => 'The Junior Suite elevated %s — a private French balcony frames sweeping views across your 53 sqm haven.',
                'is_featured' => false,
            ],
        ];

        $nextId = 16;
        $rooms = [];

        foreach ($destinationsConfig as $destination => $cfg) {
            foreach ($sharedTemplates as $tpl) {
                $unitCount = $tpl['room_category'] === 'room' ? 10 : 5;
                $baseNum = (int) $tpl['code'];

                for ($i = 0; $i < $unitCount; $i++) {
                    $id = ($i === 0 && isset($cfg['ids'][$tpl['room_type']]))
                        ? $cfg['ids'][$tpl['room_type']]
                        : $nextId++;

                    $rooms[] = [
                        'id' => $id,
                        'room_number' => $cfg['prefix'].'-'.($baseNum + $i),
                        'room_name' => $cfg['label'].' '.$tpl['room_type'],
                        'room_type' => $tpl['room_type'],
                        'room_category' => $tpl['room_category'],
                        'destination' => $destination,
                        'price_per_night' => max(85.00, $tpl['base_price'] + $cfg['price_offset']),
                        'max_adults' => $tpl['max_adults'],
                        'max_children' => $tpl['max_children'],
                        'size_sqm' => $tpl['size_sqm'],
                        'amenities' => $tpl['amenities'],
                        'image_path' => $tpl['image_path'],
                        'images' => $tpl['images'],
                        'status' => 'Available',
                        'description' => sprintf($tpl['description_tpl'], $cfg['room_context']),
                        'is_featured' => $i === 0 && $tpl['is_featured'] && $destination === 'Phnom Penh',
                    ];
                }
            }

            $exc = $cfg['exclusive'];
            $excBaseNum = (int) explode('-', $exc['room_number'])[1];
            for ($i = 0; $i < 5; $i++) {
                $id = ($i === 0) ? $exc['id'] : $nextId++;
                $rooms[] = [
                    'id' => $id,
                    'room_number' => $cfg['prefix'].'-'.($excBaseNum + $i),
                    'room_name' => $exc['room_name'],
                    'room_type' => $exc['room_type'],
                    'room_category' => 'suite',
                    'destination' => $destination,
                    'price_per_night' => $exc['price_per_night'],
                    'max_adults' => $exc['max_adults'],
                    'max_children' => $exc['max_children'],
                    'size_sqm' => $exc['size_sqm'],
                    'amenities' => $exc['amenities'],
                    'image_path' => $exc['image_path'],
                    'images' => $exc['images'],
                    'status' => 'Available',
                    'description' => $exc['description'],
                    'is_featured' => $i === 0,
                ];
            }
        }

        usort($rooms, fn ($a, $b) => $a['id'] <=> $b['id']);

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

        if (DB::getDriverName() === 'pgsql') {
            foreach (['users', 'rooms', 'bookings', 'payments', 'reviews'] as $table) {
                DB::statement("SELECT setval(pg_get_serial_sequence('{$table}', 'id'), COALESCE((SELECT MAX(id) FROM {$table}), 1), true)");
            }
        }
    }
}
