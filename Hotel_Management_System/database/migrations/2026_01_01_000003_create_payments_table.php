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
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained('bookings')->cascadeOnDelete();
            $table->decimal('amount_paid', 10, 2);
            $table->string('payment_method', 50)->default('ABA KHQR'); // ABA KHQR, Credit Card, Cash, Wing
            $table->string('payment_status', 30)->default('Paid'); // Paid, Pending, Refunded, Failed
            $table->string('transaction_ref', 60)->nullable();
            $table->dateTime('payment_date')->nullable();
            $table->timestamps();

            $table->index('booking_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
