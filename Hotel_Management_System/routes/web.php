<?php

use App\Http\Controllers\Hotel\HomeController;
use App\Http\Controllers\Hotel\HotelPageController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');

Route::controller(HotelPageController::class)->group(function () {
    Route::get('/suites', 'suites')->name('hotel.suites');
    Route::get('/destinations', 'destinations')->name('hotel.destinations');
    Route::get('/experiences', 'experiences')->name('hotel.experiences');
    Route::get('/reviews', 'reviews')->name('hotel.reviews');
    Route::get('/about', 'about')->name('hotel.about');
    Route::get('/contact', 'contact')->name('hotel.contact');
    Route::get('/concierge', 'concierge')->name('hotel.concierge');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
