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
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('booking_ref', 30)->unique();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('room_id')->constrained('rooms')->cascadeOnDelete();
            $table->string('guest_name', 100);
            $table->string('guest_email', 120);
            $table->string('guest_phone', 30)->nullable();
            $table->date('check_in_date');
            $table->date('check_out_date');
            $table->integer('total_nights');
            $table->integer('adults_count')->default(1);
            $table->integer('children_count')->default(0);
            $table->integer('rooms_count')->default(1);
            $table->decimal('total_amount', 10, 2);
            $table->string('booking_status', 30)->default('Confirmed'); // Pending, Confirmed, Checked-In, Checked-Out, Cancelled
            $table->text('special_requests')->nullable();
            $table->dateTime('booking_date')->nullable();
            $table->timestamps();

            $table->index('user_id');
            $table->index('room_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
