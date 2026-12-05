import { Head, Link } from '@inertiajs/react';
import { HotelLayout } from '@/layouts/hotel/hotel-layout';

export default function AboutPage() {
    const pillars = [
        {
            number: '01',
            title: 'Authentic Khmer Heritage',
            description:
                'Every property is designed in collaboration with Cambodian artisans, blending Angkorian architectural grace with contemporary serenity.',
        },
        {
            number: '02',
            title: 'Bespoke Sanctuary Service',
            description:
                'From private sunrise temple transfers in Siem Reap to sunset river cruises in Phnom Penh, our 24/7 concierge tailors every detail.',
        },
        {
            number: '03',
            title: 'Sustainable Luxury',
            description:
                'We source organic ingredients from local farms across Kampot, Battambang, and Kandal while preserving Cambodia’s natural landscapes.',
        },
    ];

    const destinations = [
        {
            city: 'Phnom Penh',
            property: 'GrandStay Riverside Palace',
            tagline: 'Overlooking the confluence of the Mekong and Tonle Sap rivers.',
        },
        {
            city: 'Siem Reap',
            property: 'GrandStay Angkor Pavilions',
            tagline: 'Private pool villas tucked minutes from the ancient temples of Angkor.',
        },
        {
            city: 'Koh Rong & Kep',
            property: 'GrandStay Coastal Sanctuary',
            tagline: 'Secluded oceanfront suites framed by turquoise waters and pepper hills.',
        },
    ];

    return (
        <HotelLayout>
            <Head title="About Us" />

            <div className="animate-fade-in-up stagger-1 text-[#f5efe6]">
                {/* Hero Section */}
                <section className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4a853]/30 bg-[#1c1814] text-[#d4a853] text-xs tracking-[0.2em] uppercase mb-8">
                        <span>Our Story &amp; Heritage</span>
                    </div>

                    <h1 className="font-serif text-4xl md:text-6xl font-normal tracking-tight text-[#faf6f0] leading-tight mb-6">
                        Curating Sanctuaries of{' '}
                        <span className="italic text-[#d4a853]">Khmer Hospitality</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-base md:text-lg text-[#a89f91] leading-relaxed">
                        Founded in Cambodia, GrandStay Hotels &amp; Resorts was born from a simple vision:
                        to unite timeless Cambodian warmth with world-class architectural elegance across
                        the Kingdom’s most iconic destinations.
                    </p>
                </section>

                {/* Stats Strip */}
                <section className="border-y border-[#2a241e] bg-[#191512]/80">
                    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#2a241e]">
                        {[
                            { value: '04', label: 'Iconic Destinations' },
                            { value: '120+', label: 'Private Suites & Villas' },
                            { value: '24/7', label: 'Dedicated Concierge' },
                            { value: '4.9★', label: 'Guest Satisfaction' },
                        ].map((stat, index) => (
                            <div key={index} className="py-10 px-6 text-center">
                                <div className="font-serif text-3xl md:text-4xl text-[#d4a853] mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-xs tracking-[0.18em] uppercase text-[#a89f91]">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Philosophy & Pillars */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                        <div>
                            <p className="text-xs tracking-[0.22em] uppercase text-[#d4a853] mb-3">
                                The GrandStay Standard
                            </p>
                            <h2 className="font-serif text-3xl md:text-4xl text-[#faf6f0]">
                                Crafted Around Tranquility
                            </h2>
                        </div>
                        <p className="max-w-md text-sm text-[#a89f91] leading-relaxed">
                            Whether arriving for a cultural expedition or a quiet coastal retreat, every stay
                            is thoughtfully orchestrated from check-in to farewell.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {pillars.map((pillar) => (
                            <div
                                key={pillar.number}
                                className="p-8 rounded-2xl bg-[#191512] border border-[#2a241e] hover:border-[#d4a853]/50 transition-colors"
                            >
                                <span className="font-serif text-sm text-[#d4a853] block mb-6">
                                    {pillar.number}
                                </span>
                                <h3 className="font-serif text-xl text-[#faf6f0] mb-3">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm text-[#a89f91] leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Destinations Showcase */}
                <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#191512]/80 border-y border-[#2a241e]">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-14">
                            <p className="text-xs tracking-[0.22em] uppercase text-[#d4a853] mb-3">
                                Across The Kingdom
                            </p>
                            <h2 className="font-serif text-3xl md:text-4xl text-[#faf6f0]">
                                Our Signature Collection
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            {destinations.map((item) => (
                                <div
                                    key={item.city}
                                    className="p-7 rounded-2xl bg-[#14110f] border border-[#2a241e] flex flex-col justify-between"
                                >
                                    <div>
                                        <span className="text-xs tracking-[0.2em] uppercase text-[#d4a853]">
                                            {item.city}
                                        </span>
                                        <h3 className="font-serif text-xl text-[#faf6f0] mt-2 mb-3">
                                            {item.property}
                                        </h3>
                                        <p className="text-sm text-[#a89f91] leading-relaxed">
                                            {item.tagline}
                                        </p>
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-[#2a241e]">
                                        <Link
                                            href="/destinations"
                                            className="text-xs tracking-[0.15em] uppercase text-[#d4a853] hover:text-[#e6be6a] transition-colors"
                                        >
                                            Explore Property →
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Bottom CTA */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
                    <h2 className="font-serif text-3xl md:text-4xl text-[#faf6f0] mb-4">
                        Begin Your Stay With GrandStay
                    </h2>
                    <p className="text-sm md:text-base text-[#a89f91] mb-8">
                        Explore our curated suites and private pool villas with instant confirmation.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="/suites"
                            className="px-7 py-3.5 rounded-full bg-[#e6b85c] text-[#14110f] font-medium text-sm hover:bg-[#f0c775] transition-colors"
                        >
                            Explore Suites &amp; Rooms
                        </Link>
                        <Link
                            href="/contact"
                            className="px-7 py-3.5 rounded-full border border-[#2a241e] bg-[#191512] text-[#faf6f0] text-sm hover:border-[#d4a853]/50 transition-colors"
                        >
                            Contact Concierge
                        </Link>
                    </div>
                </section>
            </div>
                    </HotelLayout>
    );
}

