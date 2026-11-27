import { Droplets, Flame, Wind } from 'lucide-react';
import { FacilityPage } from '@/components/hotel/facility-page';

export default function SteamAndSaunaPage() {
    return (
        <FacilityPage
            slug="steam-and-sauna"
            pageTitle="Steam & Sauna"
            eyebrow="Hotel Facilities · Thermal Suite"
            titlePrefix="Thermal"
            titleAccent="Steam & Sauna"
            subtitle="Reset body and mind in our cedarwood Finnish sauna, aromatic eucalyptus steam room, and chilled vitality plunge."
            heroImage="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2000&q=80"
            heroAlt="Warm cedarwood sauna and thermal wellness sanctuary"
            specs={[
                { label: 'Opening Hours', value: '07:00 – 22:00' },
                { label: 'Location', value: 'Wellness Wing, Level 4' },
                { label: 'Thermal Zones', value: '85°C Dry · 46°C Steam' },
                { label: 'Guest Access', value: 'Complimentary' },
            ]}
            overviewLabel="Thermal Ritual"
            overviewTitle="Contrast therapy crafted for deep restoration"
            overviewDescription="Hidden behind acoustic stone walls on the fourth floor, our thermal suite invites you to move unhurriedly between dry cedar heat, botanical steam, and invigorating cold rain showers."
            highlights={[
                'Hand-built Canadian red cedar sauna heated to 85°C with volcanic stones',
                'Marble steam chamber infused hourly with organic Cambodian lemongrass and eucalyptus',
                '12°C cold plunge basin and tropical rain deluge showers',
                'Private changing suites with heated floors, plush robes, and herbal tea lounge',
            ]}
            detailImage="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1400&q=80"
            detailAlt="Serene spa relaxation lounge and herbal tea service"
            detailCaption="Thermal Relaxation Lounge · Wellness Wing"
            offeringsLabel="Thermal Circuits"
            offeringsTitle="Three steps to complete renewal"
            offeringsDescription="The thermal journey is sequenced intentionally — heat to open, cold to invigorate, rest to restore. Move through the circuit at your own pace, alone or alongside a partner. No booking is required for self-guided sessions."
            offeringsNote="Thermal suites are open daily from 07:00 – 22:00. Towels, robes, and mineral water are provided. Guests are advised to hydrate well before and after each thermal circuit."
            offerings={[
                {
                    icon: Flame,
                    title: 'Finnish Cedar Sauna',
                    tag: '80°C – 90°C',
                    description:
                        'Dry radiant heat that eases muscular tension, boosts circulation, and promotes restorative sleep.',
                },
                {
                    icon: Wind,
                    title: 'Botanical Steam Room',
                    tag: '45°C · 100% Humidity',
                    description:
                        'Warm mist infused with crushed lemongrass and kaffir lime to clear airways and hydrate skin.',
                },
                {
                    icon: Droplets,
                    title: 'Cold Plunge & Tea Lounge',
                    tag: '12°C Vitality',
                    description:
                        'Brisk immersion followed by warm ginger-pandan tea on heated stone daybeds.',
                },
            ]}
            ctaTitle="Pair your stay with daily thermal rituals"
            ctaDescription="Complimentary for all registered guests, or book a private couples thermal session ahead of your Spa treatment."
        />
    );
}
