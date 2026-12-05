import { Link } from '@inertiajs/react';
import {
    Clock,
    Mail,
    MapPin,
    Phone,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from '@/components/hotel/brand-logo';
import { login, register } from '@/routes';
const DESTINATIONS = [
    'Phnom Penh',
    'Siem Reap',
    'Sihanoukville',
    'Kampot',
    'Kep',
    'Battambang',
];
export function HotelFooter() {
    const [currentYear] = useState(() => new Date().getFullYear());
    return (
        <footer className="border-t border-stone-200/70 bg-[#151311] text-stone-300 dark:border-stone-800/80">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
                    {/* Brand & Ethos */}
                    <div className="lg:col-span-4">
                        <BrandLogo variant="light" />
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone-400">
                            Sanctuaries of modern Khmer hospitality across
                            Cambodia&apos;s rivers, heritage temples, and serene
                            coastlines. Designed for effortless stays, curated
                            dining, and 24/7 AI concierge assistance.
                        </p>
                        <div className="mt-6 flex items-start gap-2.5 text-xs text-stone-400">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AD63]" />
                            <span>
                                Flagship: Preah Sisowath Quay, Daun Penh, Phnom
                                Penh, Cambodia
                            </span>
                        </div>
                    </div>

                    {/* Destinations */}
                    <div className="lg:col-span-2">
                        <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4AD63] uppercase">
                            Destinations
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            {DESTINATIONS.map((city) => (
                                <li key={city}>
                                    <a
                                        href="#destinations"
                                        className="text-stone-400 transition-colors hover:text-white"
                                    >
                                        {city}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Guest Services */}
                    <div className="lg:col-span-3">
                        <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4AD63] uppercase">
                            Guest Services
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            <li>
                                <a
                                    href="#suites"
                                    className="text-stone-400 transition-colors hover:text-white"
                                >
                                    Suites &amp; Villas Collection
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#concierge"
                                    className="inline-flex items-center gap-1.5 text-stone-400 transition-colors hover:text-white"
                                >
                                    <Sparkles className="h-3.5 w-3.5 text-[#D4AD63]" />
                                    <span>Gemini AI Concierge</span>
                                </a>
                            </li>
                            <li>
                                <Link
                                    href={login()}
                                    className="text-stone-400 transition-colors hover:text-white"
                                >
                                    Manage My Booking
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={register()}
                                    className="text-stone-400 transition-colors hover:text-white"
                                >
                                    GrandStay Membership
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Payment Trust */}
                    <div className="lg:col-span-3">
                        <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4AD63] uppercase">
                            24/7 Hospitality Desk
                        </h3>
                        <ul className="mt-4 space-y-3 text-sm text-stone-400">
                            <li className="flex items-center gap-2.5">
                                <Phone className="h-4 w-4 shrink-0 text-[#D4AD63]" />
                                <span className="font-mono text-xs text-stone-200">
                                    +855 23 999 888
                                </span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail className="h-4 w-4 shrink-0 text-[#D4AD63]" />
                                <span>concierge@grandstay.com</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Clock className="h-4 w-4 shrink-0 text-[#D4AD63]" />
                                <span>
                                    Check-in 2:00 PM · Check-out 12:00 PM
                                </span>
                            </li>
                        </ul>

                        <div className="mt-5 rounded-md border border-stone-800 bg-stone-900/60 p-3">
                            <div className="flex items-center gap-1.5 text-[11px] font-medium text-stone-300">
                                <ShieldCheck className="h-3.5 w-3.5 text-[#D4AD63]" />
                                <span>Trusted Payment Partners</span>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px] text-stone-400">
                                <span className="rounded border border-stone-700 px-2 py-0.5 text-stone-200">
                                    ABA KHQR
                                </span>
                                <span className="rounded border border-stone-700 px-2 py-0.5">
                                    VISA / MC
                                </span>
                                <span className="rounded border border-stone-700 px-2 py-0.5">
                                    WING
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-800/80 pt-6 text-xs text-stone-500 sm:flex-row">
                    <p>
                        &copy; {currentYear} GrandStay Hotels &amp; Resorts. All
                        rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <span>USD ($) Pricing</span>
                        <a
                            href="#suites"
                            className="transition-colors hover:text-stone-300"
                        >
                            Cancellation Policy
                        </a>
                        <a
                            href="#concierge"
                            className="transition-colors hover:text-stone-300"
                        >
                            24/7 Support
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
