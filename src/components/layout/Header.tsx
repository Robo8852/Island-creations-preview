"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 py-3 bg-white shadow-sm border-b border-sand-200"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex flex-col">
                    <span className="font-serif text-xl md:text-2xl text-brand-primary leading-none">
                        {BUSINESS.name}
                    </span>
                    <span className="hidden md:block text-[10px] md:text-xs uppercase tracking-[0.2em] text-brand-secondary font-medium whitespace-nowrap">
                        {BUSINESS.tagline}
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "text-sm uppercase tracking-widest font-medium transition-colors hover:text-brand-secondary",
                                pathname === link.href ? "text-brand-secondary" : "text-brand-primary"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button asChild className="bg-brand-primary hover:bg-brand-primary-light">
                        <Link href="/contact">Get A Quote</Link>
                    </Button>
                </nav>

                {/* Mobile Toggle */}
                <div className="lg:hidden flex items-center gap-4">
                    <a href={BUSINESS.phoneHref} className="p-2 text-brand-primary">
                        <Phone className="w-5 h-5" />
                    </a>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 text-brand-primary"
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={cn(
                    "fixed inset-0 bg-sand-50 z-40 lg:hidden transition-transform duration-500 ease-in-out px-10 py-20",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <nav className="flex flex-col gap-8 items-center text-center">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                                "text-2xl font-serif text-brand-primary",
                                pathname === link.href && "text-brand-secondary"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button
                        asChild
                        size="lg"
                        className="w-full mt-4 bg-brand-primary text-white"
                    >
                        <Link href="/contact" onClick={() => setIsOpen(false)}>
                            Get A Quote
                        </Link>
                    </Button>
                    <div className="mt-auto pt-10 text-brand-primary/60 text-sm">
                        <p>{BUSINESS.phone}</p>
                        <p className="mt-2 uppercase tracking-widest text-[10px]">
                            {BUSINESS.license}
                        </p>
                    </div>
                </nav>
            </div>
        </header>
    );
}
