import Link from "next/link";
import type { Metadata } from "next";
import { MapPin, ArrowRight } from "lucide-react";
import { locations } from "@/data/locations";
import { BUSINESS } from "@/lib/constants";
import { CTABanner } from "@/components/shared/CTABanner";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
    title: "Service Areas | Florida Gulf Coast Landscaping",
    description: "Island Creations serves Sarasota, Bradenton, Anna Maria Island, Longboat Key, Siesta Key, and surrounding Gulf Coast communities with professional landscaping services.",
    alternates: { canonical: `${BUSINESS.url}/areas` },
};

export default function AreasPage() {
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.url },
            { "@type": "ListItem", position: 2, name: "Service Areas", item: `${BUSINESS.url}/areas` },
        ],
    };

    return (
        <div className="pt-32">
            <JsonLd data={breadcrumbSchema} />

            <div className="container mx-auto px-6 mb-24">
                <div className="text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block underline decoration-brand-secondary underline-offset-8">
                        Where We Work
                    </span>
                    <h1 className="font-serif text-5xl md:text-7xl text-brand-primary mb-8">
                        Service Areas
                    </h1>
                    <p className="text-sand-600 text-lg max-w-2xl mx-auto">
                        Proudly serving Florida&apos;s Gulf Coast communities with expert coastal landscaping, from barrier islands to master-planned communities.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {locations.map((location) => (
                        <Link
                            key={location.slug}
                            href={`/areas/${location.slug}`}
                            className="group block p-8 bg-white border border-sand-200 hover:border-brand-secondary/30 transition-all hover:shadow-xl"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <MapPin className="w-5 h-5 text-brand-secondary" />
                                <h2 className="font-serif text-2xl text-brand-primary">{location.name}</h2>
                            </div>
                            <p className="text-sand-600 text-sm leading-relaxed mb-4">
                                {location.description}
                            </p>
                            <p className="text-xs text-sand-500 mb-6">
                                {location.county} County
                            </p>
                            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-secondary group-hover:gap-3 transition-all">
                                View Area Details <ArrowRight className="w-3 h-3" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <CTABanner />
        </div>
    );
}
