import { Sun, UtensilsCrossed, Waves } from 'lucide-react';
import { FacilityPage } from '@/components/hotel/facility-page';

export default function MekongViewPoolPage() {
    return (
        <FacilityPage
            slug="mekong-view-pool"
            pageTitle="Mekong View Pool"
            eyebrow="Hotel Facilities · Riverside Deck"
            titlePrefix="Mekong View"
            titleAccent="Infinity Pool"
            subtitle="Swim above the confluence of the Mekong and Tonle Sap rivers on our heated saltwater terrace, framed by teak loungers and private cabanas."
            heroImage="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=2000&q=80"
            heroAlt="Mekong View Infinity Pool overlooking the river at sunset"
            specs={[
                { label: 'Opening Hours', value: '06:00 – 22:00' },
                { label: 'Location', value: 'Sky Terrace, Level 5' },
                { label: 'Pool Water', value: '28°C Saltwater' },
                { label: 'Guest Access', value: 'Complimentary' },
            ]}
            overviewLabel="Riverside Sanctuary"
            overviewTitle="Designed for unhurried mornings and golden-hour swims"
            overviewDescription="Stretching 28 meters along the riverfront edge, our infinity pool pairs mineral-balanced saltwater with unobstructed views of passing riverboats and the Phnom Penh skyline."
            highlights={[
                'Temperature-controlled saltwater filtration gentle on skin and eyes',
                'Private shaded cabanas with chilled towels and mineral water service',
                'Dedicated sunrise lap lane from 06:00 to 09:00 daily',
                'Poolside bar serving fresh tropical juices and sunset aperitifs',
            ]}
            detailImage="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=80"
            detailAlt="Luxury poolside loungers and cabanas"
            detailCaption="Sky Terrace Pool Deck · Level 5"
            offeringsLabel="Poolside Experience"
            offeringsTitle="Curated moments by the water"
            offeringsDescription="From the first light of morning to the quiet hours after sunset, the pool deck is designed to hold every mood — languid, social, or simply still. Each experience below is available to all resident guests."
            offeringsNote="Pool hours are 06:00 – 22:00 daily. Private cabana reservations and in-water beverages can be arranged through the concierge at no additional booking fee."
            offerings={[
                {
                    icon: Waves,
                    title: 'Morning Lap Hours',
                    tag: '06:00 – 09:00',
                    description:
                        'Quiet, dedicated lap lanes in crisp morning air before the sun reaches full warmth.',
                },
                {
                    icon: Sun,
                    title: 'Private River Cabanas',
                    tag: 'All Day',
                    description:
                        'Plush daybeds with linen drapery, USB charging, cold-pressed refreshments, and attentive bell service.',
                },
                {
                    icon: UtensilsCrossed,
                    title: 'Sunset Aperitif & Tapas',
                    tag: '17:00 – 20:00',
                    description:
                        'Artisanal Kampot pepper cocktails, chilled oysters, and light Khmer bites served directly to your lounger.',
                },
            ]}
            ctaTitle="Wake up to riverfront serenity"
            ctaDescription="Every GrandStay suite includes full complimentary access to the Mekong View Pool and private terrace cabanas."
        />
    );
}
