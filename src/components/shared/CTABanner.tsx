import Link from "next/link";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function CTABanner() {
    return (
        <section className="py-24 relative overflow-hidden bg-brand-primary">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-1/2 h-full bg-brand-primary-light/10 -skew-x-12 -translate-x-1/2" />
            <div className="absolute bottom-0 right-0 w-1/2 h-full bg-brand-secondary/5 skew-x-12 translate-x-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center text-sand-50">
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl mb-8 leading-tight">
                        Ready to <span className="italic text-brand-secondary-light">Transform</span> Your Outdoor Space?
                    </h2>
                    <p className="text-sand-200 text-lg md:text-xl mb-12 uppercase tracking-[0.2em] font-medium">
                        Contact us today for a free on-site consultation and estimate.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                        <Button asChild size="lg" className="bg-brand-secondary hover:bg-brand-secondary-light text-brand-primary font-bold px-10 py-8 text-xl rounded-none transition-all hover:scale-105">
                            <Link href="/contact">Get a Free Quote</Link>
                        </Button>

                        <a
                            href={BUSINESS.phoneHref}
                            className="group flex flex-col items-center sm:items-start"
                        >
                            <span className="text-[10px] uppercase tracking-[0.5em] text-brand-secondary-light mb-1">Call Us Directly</span>
                            <span className="text-2xl md:text-3xl font-serif group-hover:text-brand-secondary transition-colors">
                                {BUSINESS.phone}
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
