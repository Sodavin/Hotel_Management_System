<?php

namespace App\Http\Controllers\Hotel;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class HotelPageController extends Controller
{
    public function suites(): Response
    {
        return Inertia::render('suites/index');
    }

    public function mekongViewPool(): Response
    {
        return Inertia::render('facilities/mekong-view-pool');
    }

    public function gym(): Response
    {
        return Inertia::render('facilities/gym');
    }

    public function steamAndSauna(): Response
    {
        return Inertia::render('facilities/steam-and-sauna');
    }

    public function laundry(): Response
    {
        return Inertia::render('facilities/laundry');
    }

    public function tennis(): Response
    {
        return Inertia::render('facilities/tennis');
    }

    public function spaAndMassage(): Response
    {
        return Inertia::render('facilities/spa-and-massage');
    }

    public function destinations(): Response
    {
        return Inertia::render('destinations/index');
    }

    public function experiences(): Response
    {
        return Inertia::render('experiences/index');
    }

    public function reviews(): Response
    {
        return Inertia::render('reviews/index');
    }

    public function about(): Response
    {
        return Inertia::render('about/index');
    }

    public function contact(): Response
    {
        return Inertia::render('contact/index');
    }

    public function concierge(): Response
    {
        return Inertia::render('concierge/index');
    }
}
