<?php

use App\Http\Controllers\Admin\AdminBookingController;
use App\Http\Controllers\Admin\AdminBranchController;
use App\Http\Controllers\Admin\AdminCalendarController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminPaymentController;
use App\Http\Controllers\Admin\AdminReviewController;
use App\Http\Controllers\Admin\AdminRoomController;
use App\Http\Controllers\Admin\AdminUserController;
use App\Http\Controllers\Hotel\BookingController;
use App\Http\Controllers\Hotel\ConciergeController;
use App\Http\Controllers\Hotel\HomeController;
use App\Http\Controllers\Hotel\HotelPageController;
use App\Http\Controllers\Hotel\UserBookingController;
use App\Http\Controllers\Hotel\UserDashboardController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');

Route::controller(HotelPageController::class)->group(function () {
    Route::get('/suites', 'suites')->name('hotel.suites');
    Route::get('/suites/{room}', 'suiteDetail')->name('hotel.suites.detail');
    Route::get('/facilities/mekong-view-pool', 'mekongViewPool')->name(
        'hotel.facilities.pool',
    );
    Route::get('/facilities/gym', 'gym')->name('hotel.facilities.gym');
    Route::get('/facilities/steam-and-sauna', 'steamAndSauna')->name(
        'hotel.facilities.steam-sauna',
    );
    Route::get('/facilities/laundry', 'laundry')->name(
        'hotel.facilities.laundry',
    );
    Route::get('/facilities/golf', 'golf')->name('hotel.facilities.golf');
    Route::get('/facilities/spa-and-massage', 'spaAndMassage')->name(
        'hotel.facilities.spa',
    );
    Route::get('/destinations', 'destinations')->name('hotel.destinations');
    Route::get('/experiences', 'experiences')->name('hotel.experiences');
    Route::get('/reviews', 'reviews')->name('hotel.reviews');
    Route::get('/about', 'about')->name('hotel.about');
    Route::get('/contact', 'contact')->name('hotel.contact');
    Route::post('/contact', 'storeContact')->middleware('throttle:10,1')->name('hotel.contact.store');
});

Route::get('/concierge', [ConciergeController::class, 'index'])->name('hotel.concierge');
Route::get('/concierge/history', [ConciergeController::class, 'history'])->name('hotel.concierge.history');
Route::post('/concierge/message', [ConciergeController::class, 'send'])
    ->middleware('throttle:20,1')
    ->name('hotel.concierge.send');
Route::post('/concierge/reset', [ConciergeController::class, 'reset'])->name('hotel.concierge.reset');

Route::post('/suites/{room}/book', [BookingController::class, 'store'])->name('bookings.store');
Route::get('/bookings/{booking}/receipt', [BookingController::class, 'receipt'])->name('bookings.receipt');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', [UserDashboardController::class, 'index'])->name('dashboard');

    Route::get('my-bookings', [UserBookingController::class, 'index'])->name('bookings.index');
    Route::get('my-bookings/drawer', [UserBookingController::class, 'drawer'])->name('bookings.drawer');
    Route::patch('my-bookings/{booking}/cancel', [UserBookingController::class, 'cancel'])->name('bookings.cancel');
});

Route::middleware(['auth', 'admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/', [AdminDashboardController::class, 'index'])->name('dashboard');
        Route::post('/branch', [AdminBranchController::class, 'update'])->name('branch.update');
        Route::get('/calendar', [AdminCalendarController::class, 'index'])->name('calendar');

        Route::get('/rooms', [AdminRoomController::class, 'index'])->name('rooms.index');
        Route::post('/rooms', [AdminRoomController::class, 'store'])->name('rooms.store');
        Route::put('/rooms/{room}', [AdminRoomController::class, 'update'])->name('rooms.update');
        Route::delete('/rooms/{room}', [AdminRoomController::class, 'destroy'])->name('rooms.destroy');

        Route::get('/bookings', [AdminBookingController::class, 'index'])->name('bookings.index');
        Route::patch('/bookings/{booking}/status', [AdminBookingController::class, 'updateStatus'])->name('bookings.status');

        Route::get('/payments', [AdminPaymentController::class, 'index'])->name('payments.index');
        Route::patch('/payments/{payment}', [AdminPaymentController::class, 'update'])->name('payments.update');

        Route::get('/reviews', [AdminReviewController::class, 'index'])->name('reviews.index');
        Route::patch('/reviews/{review}/approve', [AdminReviewController::class, 'toggleApproval'])->name('reviews.approve');
        Route::delete('/reviews/{review}', [AdminReviewController::class, 'destroy'])->name('reviews.destroy');

        Route::get('/users', [AdminUserController::class, 'index'])->name('users.index');
        Route::patch('/users/{user}/role', [AdminUserController::class, 'updateRole'])->name('users.role');
    });

require __DIR__.'/settings.php';
