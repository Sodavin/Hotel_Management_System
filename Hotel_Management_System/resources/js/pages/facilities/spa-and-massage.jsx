import { Flower2, Sparkles, Sun } from 'lucide-react';
import { FacilityPage } from '@/components/hotel/facility-page';

export default function SpaAndMassagePage() {
    return (
        <FacilityPage
            slug="spa-and-massage"
            pageTitle="Spa & Massage"
            eyebrow="Hotel Facilities · Holistic Sanctuary"
            titlePrefix="Khmer"
            titleAccent="Spa & Massage"
            subtitle="Restore balance with traditional Khmer herbal compresses, warm river-stone massages, and bespoke botanical facials in serene private suites."
            heroImage="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=2000&q=80"
            heroAlt="Serene luxury spa massage treatment suite"
            specs={[
                { label: 'Opening Hours', value: '09:00 – 22:00' },
                { label: 'Location', value: 'Wellness Wing, Level 4' },
                { label: 'Treatment Suites', value: '6 Private Rooms' },
                { label: 'Booking', value: 'Reservation Recommended' },
            ]}
            overviewLabel="Ancient Remedies"
            overviewTitle="Botanical healing rooted in Khmer tradition"
            overviewDescription="Drawing on centuries-old Cambodian wellness rituals, our therapists blend organic Kampot lemongrass, turmeric, and jasmine oils with slow rhythmic acupressure to melt away travel fatigue."
            highlights={[
                '6 tranquil single and couples treatment suites with private rain showers',
                'Hand-blended organic essential oils, rice-bran scrubs, and warm herbal poultices',
                'Complimentary access to the Steam & Sauna thermal suite before every treatment',
                'Post-treatment relaxation on private daybeds with warm pandan-ginger infusion',
            ]}
            detailImage="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1400&q=80"
            detailAlt="Warm spa stones and organic botanical oils"
            detailCaption="6 Private Treatment Suites · Couples Rituals Available"
            offeringsLabel="Signature Rituals"
            offeringsTitle="Curated treatments for deep calm"
            offeringsDescription="Each ritual is formulated with locally sourced botanicals and time-honoured Khmer techniques, guided by therapists trained in both Eastern and Western modalities. No two treatments are exactly the same — your session is shaped around you."
            offeringsNote="Treatments are available daily from 10:00 – 21:00. We recommend booking 24 hours in advance. All therapists are licensed and certified through the Cambodian Wellness Institute."
            offerings={[
                {
                    icon: Flower2,
                    title: 'Traditional Khmer Herbal Compress',
                    tag: '90 Minutes',
                    description:
                        'Steamed linen poultices of lemongrass, plai root, and kaffir lime pressed along energy lines to release tension.',
                },
                {
                    icon: Sun,
                    title: 'Mekong River Stone Massage',
                    tag: '75 Minutes',
                    description:
                        'Smooth heated basalt stones paired with warm jasmine oil for deep muscular relaxation and grounded stillness.',
                },
                {
                    icon: Sparkles,
                    title: 'Botanical Radiance Facial',
                    tag: '60 Minutes',
                    description:
                        'Hydrating lotus-extract cleanse, lymphatic sculpting massage, and cooling jade roller finish.',
                },
            ]}
            ctaTitle="Reserve a private spa ritual"
            ctaDescription="Pair your stay with a signature 90-minute treatment or ask our AI Concierge to recommend the ideal ritual for you."
        />
    );
}
