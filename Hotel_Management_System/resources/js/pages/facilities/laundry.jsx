import { Clock, Shirt, Sparkles } from 'lucide-react';
import { FacilityPage } from '@/components/hotel/facility-page';

export default function LaundryPage() {
    return (
        <FacilityPage
            slug="laundry"
            pageTitle="Laundry"
            eyebrow="Hotel Facilities · Garment Care"
            titlePrefix="Laundry &"
            titleAccent="Valet Pressing"
            subtitle="Effortless wardrobe care with same-day eco-friendly dry cleaning, hand-finished silk pressing, and discreet in-room pickup."
            heroImage="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=2000&q=80"
            heroAlt="Crisp freshly pressed shirts and tailored garments on wooden hangers"
            specs={[
                { label: 'Service Hours', value: '07:00 – 21:00 Daily' },
                { label: 'Same-Day Cutoff', value: 'Before 10:00 AM' },
                { label: 'Express Turnaround', value: 'Within 3 Hours' },
                { label: 'Collection', value: 'In-Suite Valet' },
            ]}
            overviewLabel="Wardrobe Care"
            overviewTitle="Impeccable presentation without lifting a finger"
            overviewDescription="From breathable resort linen to tailored evening suits and delicate Khmer silk, our in-house atelier treats every garment individually using gentle biodegradable detergents and soft-water steam finishing."
            highlights={[
                'Complimentary garment bag and itemized valet slip in every suite wardrobe',
                'Same-day return by 18:00 for items collected before 10:00',
                '3-hour Express Press service for last-minute meetings or dinners',
                'Specialized care for silk, cashmere, linen, and formalwear',
            ]}
            detailImage="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1400&q=80"
            detailAlt="Neatly folded and pressed luxury garments"
            detailCaption="In-Suite Valet Collection · Returned on Cedar Hangers"
            offeringsLabel="Garment Services"
            offeringsTitle="Tailored care for every fabric"
            offeringsDescription="From delicate silk to structured suiting, every garment is assessed individually before treatment. Our in-house specialists follow brand-specific care standards, ensuring your wardrobe returns in perfect condition — often same day."
            offeringsNote="Express turnaround (4 hours) is available for most items on request. Dry-cleaning for delicate or formal wear requires a 24-hour lead time. All services can be arranged via the room tablet or front desk."
            offerings={[
                {
                    icon: Shirt,
                    title: 'Wash, Fold & Press',
                    tag: 'Same-Day',
                    description:
                        'Gentle temperature-matched laundering returned crisp on cedar hangers or neatly tissue-folded.',
                },
                {
                    icon: Sparkles,
                    title: 'Eco Dry Cleaning',
                    tag: 'Solvent-Free',
                    description:
                        'Perc-free botanical cleaning ideal for tailored jackets, evening dresses, and fine silks.',
                },
                {
                    icon: Clock,
                    title: '3-Hour Express Valet',
                    tag: '3 Hours',
                    description:
                        'Priority steaming, stain treatment, and leather shoe polishing delivered directly to your suite.',
                },
            ]}
            ctaTitle="Travel lighter, arrive pressed"
            ctaDescription="Schedule a pickup anytime via your in-room tablet, reception, or our 24/7 AI Concierge."
        />
    );
}
