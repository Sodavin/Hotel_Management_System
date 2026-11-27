import { Car, Flag, Trophy } from 'lucide-react';
import { FacilityPage } from '@/components/hotel/facility-page';

export default function GolfPage() {
    return (
        <FacilityPage
            slug="golf"
            pageTitle="Golf"
            eyebrow="Hotel Facilities · Championship Links"
            titlePrefix="Private"
            titleAccent="Golf Privileges"
            subtitle="Enjoy preferred tee times, private chauffeur transfers, and championship 18-hole rounds at Cambodia's premier partner courses."
            heroImage="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=2000&q=80"
            heroAlt="Lush championship golf course fairways at sunrise"
            specs={[
                { label: 'Tee Times', value: '06:00 – 16:30' },
                { label: 'Course Format', value: '18-Hole Par 72' },
                { label: 'Transfer Time', value: '20 Min Chauffeur' },
                { label: 'Rental Sets', value: 'Titleist & TaylorMade' },
            ]}
            overviewLabel="Fairway Access"
            overviewTitle="Seamless rounds from suite doorstep to first tee"
            overviewDescription="Our golf concierge arranges every detail of your morning on the links — from priority sunrise tee times and private luxury transfers to seasoned local caddies and tour-grade club rentals."
            highlights={[
                'Guaranteed preferred tee times at championship courses in Phnom Penh & Siem Reap',
                'Private air-conditioned SUV transfer with chilled towels and breakfast box',
                'Experienced English-speaking caddies and GPS-equipped golf buggies',
                'Premium Titleist & TaylorMade club rentals available in right and left-hand sets',
            ]}
            detailImage="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1400&q=80"
            detailAlt="Manicured putting green and golf fairway"
            detailCaption="Partner Championship Courses · Door-to-Door Concierge"
            offeringsLabel="On The Course"
            offeringsTitle="Curated for every handicap"
            offeringsDescription="Whether you are stepping onto a fairway for the first time or refining a single-digit handicap, our partnerships with the region's finest courses are matched with on-site coaching and seamless tee-time logistics."
            offeringsNote="Tee times are arranged exclusively for GrandStay guests. Equipment hire, green fees, and caddy gratuity can be consolidated into your room account. Please allow 48 hours for advance course bookings."
            offerings={[
                {
                    icon: Flag,
                    title: '18-Hole Championship Rounds',
                    tag: 'Par 72',
                    description:
                        'Lush tropical fairways, sculpted bunkers, and lakeside greens with priority morning tee times.',
                },
                {
                    icon: Car,
                    title: 'Chauffeur & Caddy Service',
                    tag: 'Door-to-Door',
                    description:
                        'Private transfers from your hotel lobby with club handling, buggy reservation, and dedicated caddy.',
                },
                {
                    icon: Trophy,
                    title: 'Private Coaching & Warm-Up',
                    tag: 'Driving Range',
                    description:
                        'Floodlit practice range, short-game chipping greens, and PGA-certified swing clinics on request.',
                },
            ]}
            ctaTitle="Reserve your morning tee time"
            ctaDescription="Let our concierge arrange your tee time, club rental, and post-round sports massage in one seamless booking."
        />
    );
}
