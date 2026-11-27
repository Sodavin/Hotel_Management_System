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
        Schema::table('rooms', function (Blueprint $table) {
            $table->string('room_type', 80)->change();
            $table->string('room_category', 20)->default('room')->after('room_type')->index();
            $table->unsignedSmallInteger('size_sqm')->nullable()->after('max_children');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('rooms', function (Blueprint $table) {
            $table->dropColumn(['room_category', 'size_sqm']);
            $table->string('room_type', 50)->change();
        });
    }
};
