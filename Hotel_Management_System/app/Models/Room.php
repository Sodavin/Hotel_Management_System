<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property string $room_number
 * @property string $room_name
 * @property string $room_type
 * @property string $room_category
 * @property string $destination
 * @property string $price_per_night
 * @property int $max_adults
 * @property int $max_children
 * @property int|null $size_sqm
 * @property string|null $amenities
 * @property string|null $image_path
 * @property array<int, string>|null $images
 * @property string $status
 * @property string|null $description
 * @property bool $is_featured
 * @property CarbonInterface|null $created_at
 * @property CarbonInterface|null $updated_at
 * @property-read list<string> $amenities_list
 * @property-read float|int|string|null $reviews_avg_rating
 * @property-read int|null $reviews_count
 * @property-read int|null $bookings_count
 */
class Room extends Model
{
    /** @use HasFactory<Factory<self>> */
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
     *
     * @return HasMany<Booking, $this>
     */
    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }

    /**
     * Reviews for this room
     *
     * @return HasMany<Review, $this>
     */
    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    /**
     * Scope for available rooms
     *
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeAvailable(Builder $query): Builder
    {
        return $query->where('status', 'Available');
    }

    /**
     * Scope by destination city
     *
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeByDestination(Builder $query, string $destination): Builder
    {
        return $query->where('destination', $destination);
    }

    /**
     * Scope by room type
     *
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeByType(Builder $query, string $type): Builder
    {
        return $query->where('room_type', $type);
    }

    /**
     * Scope by room category (room | suite)
     *
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeByCategory(Builder $query, string $category): Builder
    {
        return $query->where('room_category', $category);
    }

    /**
     * Amenities as an array
     *
     * @return Attribute<list<string>, never>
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
