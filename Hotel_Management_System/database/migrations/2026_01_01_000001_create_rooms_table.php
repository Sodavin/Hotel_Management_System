<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('rooms', function (Blueprint $table) {
            $table->id();
            $table->string('room_number', 20)->unique();
            $table->string('room_name', 100);
            $table->string('room_type', 50); // Suite, Deluxe, Presidential, Standard
            $table->string('destination', 60); // Phnom Penh, Siem Reap, Sihanoukville, Kampot, Battambang, Kep
            $table->decimal('price_per_night', 10, 2);
            $table->integer('max_adults')->default(2);
            $table->integer('max_children')->default(1);
            $table->text('amenities')->nullable(); // WiFi, Pool, AC, Balcony, etc.
            $table->string('image_path')->nullable();
            $table->json('images')->nullable();
            $table->string('status', 30)->default('Available'); // Available, Booked, Maintenance
            $table->text('description')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rooms');
    }
};
