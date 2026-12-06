<?php

namespace Tests\Feature;

use App\Models\ContactInquiry;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ContactPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_contact_page_renders(): void
    {
        $response = $this->get(route('hotel.contact'));

        $response->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('contact/index')
        );
    }

    public function test_guest_can_submit_contact_inquiry(): void
    {
        $response = $this->from(route('hotel.contact'))->post(route('hotel.contact.store'), [
            'name' => 'Sokha Chan',
            'email' => 'sokha@example.com',
            'phone' => '+855 12 345 678',
            'destination' => 'Siem Reap',
            'topic' => 'Suite & Villa Reservation',
            'dates' => 'Dec 20 - Dec 24',
            'message' => 'Looking for an Angkor pool villa for two guests with sunrise temple shuttle.',
        ]);

        $response->assertRedirect(route('hotel.contact'))
            ->assertSessionHas('contact_inquiry.name', 'Sokha Chan')
            ->assertSessionHas('contact_inquiry.destination', 'Siem Reap');

        $inquiry = ContactInquiry::first();
        $this->assertNotNull($inquiry);
        $this->assertStringStartsWith('GS-INQ-', $inquiry->reference);
        $this->assertSame('sokha@example.com', $inquiry->email);
        $this->assertSame('New', $inquiry->status);
        $this->assertNull($inquiry->user_id);
    }

    public function test_authenticated_user_inquiry_links_user_id(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->from(route('hotel.contact'))
            ->post(route('hotel.contact.store'), [
                'name' => $user->name,
                'email' => $user->email,
                'destination' => 'Phnom Penh',
                'topic' => 'Airport or Angkor Temple Transfer',
                'message' => 'Requesting airport pickup on arrival.',
            ]);

        $response->assertRedirect(route('hotel.contact'));

        $this->assertDatabaseHas('contact_inquiries', [
            'user_id' => $user->id,
            'email' => $user->email,
            'destination' => 'Phnom Penh',
        ]);
    }

    public function test_contact_inquiry_validates_required_fields(): void
    {
        $response = $this->from(route('hotel.contact'))->post(route('hotel.contact.store'), [
            'name' => '',
            'email' => 'not-an-email',
            'destination' => '',
            'topic' => '',
            'message' => '',
        ]);

        $response->assertRedirect(route('hotel.contact'))
            ->assertSessionHasErrors(['name', 'email', 'destination', 'topic', 'message']);
    }
}
