<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Room extends Model
{
    use HasFactory;

    protected $fillable = [
        'room_number',
        'room_name',
        'room_type',
        'room_category',
        'destination',
        'price_per_night',
        'max_adults',
        'max_children',
        'size_sqm',
        'amenities',
        'image_path',
        'images',
        'status',
        'description',
        'is_featured',
    ];

    protected function casts(): array
    {
        return [
            'price_per_night' => 'decimal:2',
            'max_adults' => 'integer',
            'max_children' => 'integer',
            'size_sqm' => 'integer',
            'images' => 'array',
            'is_featured' => 'boolean',
        ];
    }

    /**
     * Bookings for this room
     */
    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }

    /**
     * Reviews for this room
     */
    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    /**
     * Scope for available rooms
     */
    public function scopeAvailable(Builder $query): Builder
    {
        return $query->where('status', 'Available');
    }

    /**
     * Scope by destination city
     */
    public function scopeByDestination(Builder $query, string $destination): Builder
    {
        return $query->where('destination', $destination);
    }

    /**
     * Scope by room type
     */
    public function scopeByType(Builder $query, string $type): Builder
    {
        return $query->where('room_type', $type);
    }

    /**
     * Scope by room category (room | suite)
     */
    public function scopeByCategory(Builder $query, string $category): Builder
    {
        return $query->where('room_category', $category);
    }

    /**
     * Amenities as an array
     */
    protected function amenitiesList(): Attribute
    {
        return Attribute::make(
            get: function () {
                if (empty($this->amenities)) {
                    return [];
                }
                return array_map('trim', explode(',', $this->amenities));
            }
        );
    }
}
