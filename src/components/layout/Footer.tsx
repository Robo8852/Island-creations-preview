import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function Footer() {
    return (
        <footer className="bg-brand-primary text-sand-50 pt-20 pb-10">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {/* Brand Column */}
                <div className="flex flex-col gap-6">
                    <Link href="/" className="flex flex-col">
                        <span className="font-serif text-3xl">
                            {BUSINESS.name}
                        </span>
                        <span className="text-xs uppercase tracking-[0.2em] text-brand-secondary-light">
                            {BUSINESS.tagline}
                        </span>
                    </Link>
                    <p className="text-sm text-sand-200/80 leading-relaxed uppercase tracking-wider">
                        {BUSINESS.license}
                    </p>
                    <div className="flex items-center gap-4">
                        <a
                            href={BUSINESS.social.facebook}
                            className="p-2 bg-brand-primary-light hover:bg-brand-secondary transition-colors rounded-full"
                            aria-label="Facebook"
                        >
                            <Facebook className="w-5 h-5" />
                        </a>
                        <a
                            href={BUSINESS.social.instagram}
                            className="p-2 bg-brand-primary-light hover:bg-brand-secondary transition-colors rounded-full"
                            aria-label="Instagram"
                        >
                            <Instagram className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="font-serif text-xl mb-6 text-brand-secondary-light">Quick Links</h4>
                    <ul className="flex flex-col gap-4 text-sm font-medium uppercase tracking-widest">
                        <li><Link href="/about" className="hover:text-brand-secondary transition-colors">About Us</Link></li>
                        <li><Link href="/services" className="hover:text-brand-secondary transition-colors">Our Services</Link></li>
                        <li><Link href="/gallery" className="hover:text-brand-secondary transition-colors">Photo Gallery</Link></li>
                        <li><Link href="/blog" className="hover:text-brand-secondary transition-colors">Landscaping Blog</Link></li>
                        <li><Link href="/contact" className="hover:text-brand-secondary transition-colors">Get A Quote</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="font-serif text-xl mb-6 text-brand-secondary-light">Contact Us</h4>
                    <ul className="flex flex-col gap-6 text-sm">
                        <li className="flex gap-4">
                            <Phone className="w-5 h-5 text-brand-secondary-light shrink-0" />
                            <a href={BUSINESS.phoneHref} className="hover:text-brand-secondary transition-colors">
                                {BUSINESS.phone}
                            </a>
                        </li>
                        <li className="flex gap-4">
                            <Mail className="w-5 h-5 text-brand-secondary-light shrink-0" />
                            <a href={`mailto:${BUSINESS.email}`} className="hover:text-brand-secondary transition-colors break-all">
                                {BUSINESS.email}
                            </a>
                        </li>
                        <li className="flex gap-4">
                            <MapPin className="w-5 h-5 text-brand-secondary-light shrink-0" />
                            <span>{BUSINESS.address.full}</span>
                        </li>
                    </ul>
                </div>

                {/* Hours */}
                <div>
                    <h4 className="font-serif text-xl mb-6 text-brand-secondary-light">Office Hours</h4>
                    <ul className="flex flex-col gap-4 text-sm font-medium uppercase tracking-widest text-sand-200">
                        <li className="flex justify-between">
                            <span>Mon - Fri</span>
                            <span>{BUSINESS.hours.weekdays}</span>
                        </li>
                        <li className="flex justify-between">
                            <span>Sat</span>
                            <span>{BUSINESS.hours.weekdays}</span>
                        </li>
                        <li className="flex justify-between">
                            <span>Sun</span>
                            <span>{BUSINESS.hours.sunday}</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-20 pt-8 border-t border-brand-primary-light flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-sand-300">
                <p>&copy; {new Date().getFullYear()} {BUSINESS.name}. All Rights Reserved.</p>
                <p>Premium Coastal Landscaping</p>
            </div>
        </footer>
    );
}
