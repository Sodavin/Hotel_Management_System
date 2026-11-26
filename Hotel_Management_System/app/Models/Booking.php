<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Booking extends Model
{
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

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    public function payment(): HasOne
    {
        return $this->hasOne(Payment::class);
    }

    public function review(): HasOne
    {
        return $this->hasOne(Review::class);
    }

    public function scopeConfirmed(Builder $query): Builder
    {
        return $query->where('booking_status', 'Confirmed');
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->whereIn('booking_status', ['Pending', 'Confirmed', 'Checked-In']);
    }
}
