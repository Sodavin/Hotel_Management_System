import { Dumbbell, HeartPulse, UserCheck } from 'lucide-react';
import { FacilityPage } from '@/components/hotel/facility-page';

export default function GymPage() {
    return (
        <FacilityPage
            slug="gym"
            pageTitle="Gym"
            eyebrow="Hotel Facilities · Performance Studio"
            titlePrefix="Fitness &"
            titleAccent="Movement Studio"
            subtitle="Train in a sunlit studio equipped with connected Technogym cardio, Olympic free weights, and certified personal trainers on call."
            heroImage="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=80"
            heroAlt="Modern luxury hotel fitness studio"
            specs={[
                { label: 'Opening Hours', value: '24/7 Keycard Access' },
                { label: 'Location', value: 'Wellness Wing, Level 4' },
                { label: 'Equipment', value: 'Technogym Artis' },
                { label: 'Trainer Hours', value: '06:30 – 20:30' },
            ]}
            overviewLabel="Precision Wellness"
            overviewTitle="Everything you need to keep your routine effortless"
            overviewDescription="Whether you prefer an early-morning strength session or a restorative mobility flow after a long flight, our studio pairs floor-to-ceiling city views with competition-grade equipment."
            highlights={[
                'Connected Technogym Artis treadmills, bikes, and rowers with Apple Watch sync',
                'Full free-weight rack, kettlebells, cable station, and Olympic lifting platform',
                'Dedicated stretch and mobility alcove with foam rollers and mats',
                'Complimentary chilled electrolyte water, fresh fruit, and eucalyptus towels',
            ]}
            detailImage="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=80"
            detailAlt="Weight training and conditioning zone"
            detailCaption="Wellness Wing · Open 24 Hours for In-House Guests"
            offeringsLabel="Training & Recovery"
            offeringsTitle="Tailored to your pace"
            offeringsDescription="Whether you are maintaining a rigorous training schedule or simply moving to feel good, every station is set up to meet you exactly where you are — no queues, no noise, no compromise."
            offeringsNote="All equipment is sanitised and reset between sessions. Personal training packages can be arranged through the concierge."
            offerings={[
                {
                    icon: Dumbbell,
                    title: 'Strength & Conditioning',
                    tag: '24/7 Access',
                    description:
                        'Precision dumbbells up to 40 kg, dual-adjustable pulleys, and functional rigs for complete full-body training.',
                },
                {
                    icon: UserCheck,
                    title: 'Personal Coaching',
                    tag: 'By Appointment',
                    description:
                        'One-on-one sessions with certified coaches for strength, boxing fundamentals, or jet-lag recovery.',
                },
                {
                    icon: HeartPulse,
                    title: 'Mobility & Stretch Zone',
                    tag: '24/7 Access',
                    description:
                        'Quiet cushioned floor space stocked with Theragun recovery tools, resistance bands, and yoga blocks.',
                },
            ]}
            ctaTitle="Stay energized throughout your journey"
            ctaDescription="In-house guests enjoy 24-hour keycard access to the Fitness Studio and direct access to adjacent Steam & Sauna rooms."
        />
    );
}
