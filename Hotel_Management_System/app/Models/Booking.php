<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

/**
 * @property int $id
 * @property string $booking_ref
 * @property int|null $user_id
 * @property int $room_id
 * @property string $guest_name
 * @property string $guest_email
 * @property string $guest_phone
 * @property CarbonInterface|null $check_in_date
 * @property CarbonInterface|null $check_out_date
 * @property int $total_nights
 * @property int $adults_count
 * @property int $children_count
 * @property int $rooms_count
 * @property string $total_amount
 * @property string $booking_status
 * @property string|null $special_requests
 * @property CarbonInterface|null $booking_date
 * @property CarbonInterface|null $created_at
 * @property CarbonInterface|null $updated_at
 */
class Booking extends Model
{
    /** @use HasFactory<Factory<self>> */
    use HasFactory;

    protected $fillable = [
        'booking_ref',
        'user_id',
        'room_id',
        'guest_name',
        'guest_email',
        'guest_phone',
        'check_in_date',
        'check_out_date',
        'total_nights',
        'adults_count',
        'children_count',
        'rooms_count',
        'total_amount',
        'booking_status',
        'special_requests',
        'booking_date',
    ];

    protected function casts(): array
    {
        return [
            'check_in_date' => 'date',
            'check_out_date' => 'date',
            'total_nights' => 'integer',
            'adults_count' => 'integer',
            'children_count' => 'integer',
            'rooms_count' => 'integer',
            'total_amount' => 'decimal:2',
            'booking_date' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return BelongsTo<Room, $this>
     */
    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    /**
     * @return HasOne<Payment, $this>
     */
    public function payment(): HasOne
    {
        return $this->hasOne(Payment::class);
    }

    /**
     * @return HasOne<Review, $this>
     */
    public function review(): HasOne
    {
        return $this->hasOne(Review::class);
    }

    /**
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeConfirmed(Builder $query): Builder
    {
        return $query->where('booking_status', 'Confirmed');
    }

    /**
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeActive(Builder $query): Builder
    {
        return $query->whereIn('booking_status', ['Pending', 'Confirmed', 'Checked-In']);
    }
}
