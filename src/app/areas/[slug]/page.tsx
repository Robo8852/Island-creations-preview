import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, MapPin, Leaf, AlertTriangle, Star } from "lucide-react";
import { locations, getLocationBySlug } from "@/data/locations";
import { BUSINESS } from "@/lib/constants";
import { CTABanner } from "@/components/shared/CTABanner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const location = getLocationBySlug(slug);
    if (!location) return {};
    return {
        title: location.seoTitle,
        description: location.seoDescription,
        alternates: { canonical: `${BUSINESS.url}/areas/${location.slug}` },
        openGraph: {
            title: location.seoTitle,
            description: location.seoDescription,
            url: `${BUSINESS.url}/areas/${location.slug}`,
            siteName: BUSINESS.name,
            locale: "en_US",
            type: "website",
        },
    };
}

export default async function AreaPage({ params }: Props) {
    const { slug } = await params;
    const location = getLocationBySlug(slug);
    if (!location) notFound();

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "LandscapingBusiness",
        name: BUSINESS.name,
        url: BUSINESS.url,
        telephone: BUSINESS.phone,
        address: {
            "@type": "PostalAddress",
            streetAddress: BUSINESS.address.street,
            addressLocality: BUSINESS.address.city,
            addressRegion: BUSINESS.address.state,
            postalCode: BUSINESS.address.zip,
        },
        areaServed: {
            "@type": "City",
            name: location.name,
            containedInPlace: { "@type": "State", name: "Florida" },
        },
        geo: {
            "@type": "GeoCoordinates",
            latitude: location.coordinates.lat,
            longitude: location.coordinates.lng,
        },
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: location.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.url },
            { "@type": "ListItem", position: 2, name: "Service Areas", item: `${BUSINESS.url}/areas` },
            { "@type": "ListItem", position: 3, name: location.name, item: `${BUSINESS.url}/areas/${location.slug}` },
        ],
    };

    const mapSrc = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY || ""}&q=${encodeURIComponent(location.name + ", FL")}&center=${location.coordinates.lat},${location.coordinates.lng}&zoom=13`;

    return (
        <div className="pt-32">
            <JsonLd data={localBusinessSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={breadcrumbSchema} />

            {/* Breadcrumbs */}
            <div className="container mx-auto px-6 mb-8">
                <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-sand-500">
                    <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
                    <ChevronRight className="w-3 h-3" />
                    <Link href="/areas" className="hover:text-brand-primary transition-colors">Service Areas</Link>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-brand-primary font-bold">{location.name}</span>
                </nav>
            </div>

            {/* Hero */}
            <div className="container mx-auto px-6 mb-16">
                <div className="flex items-center gap-3 mb-4">
                    <MapPin className="w-6 h-6 text-brand-secondary" />
                    <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold">
                        {location.county} County
                    </span>
                </div>
                <h1 className="font-serif text-5xl md:text-7xl text-brand-primary mb-8">
                    Landscaping Services in {location.name}, FL
                </h1>
                <p className="text-sand-600 text-lg max-w-3xl leading-relaxed">
                    {location.description}
                </p>
            </div>

            <div className="container mx-auto px-6 mb-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-16">
                        {/* Description */}
                        <div>
                            {location.longDescription.split("\n\n").map((para, i) => (
                                <p key={i} className="text-sand-700 leading-relaxed mb-6">{para}</p>
                            ))}
                        </div>

                        {/* Popular Services */}
                        <div>
                            <h2 className="font-serif text-3xl text-brand-primary mb-8">
                                Popular Services in {location.name}
                            </h2>
                            <div className="space-y-6">
                                {location.popularServices.map((svc) => (
                                    <Link
                                        key={svc.slug}
                                        href={`/services/${svc.slug}`}
                                        className="block p-6 bg-sand-100 hover:bg-sand-200/50 transition-colors group"
                                    >
                                        <h3 className="font-bold text-brand-primary mb-2 group-hover:text-brand-primary-light transition-colors">
                                            {svc.name}
                                        </h3>
                                        <p className="text-sand-600 text-sm leading-relaxed">{svc.reason}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Challenges */}
                        <div>
                            <h2 className="font-serif text-3xl text-brand-primary mb-8">
                                <AlertTriangle className="w-6 h-6 inline-block mr-2 text-brand-accent" />
                                Landscaping Challenges in {location.name}
                            </h2>
                            <ul className="space-y-3">
                                {location.challenges.map((challenge, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                                        <span className="text-sand-700 text-sm leading-relaxed">{challenge}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Plants */}
                        <div>
                            <h2 className="font-serif text-3xl text-brand-primary mb-8">
                                <Leaf className="w-6 h-6 inline-block mr-2 text-palm" />
                                Plants That Thrive in {location.name}
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {location.recommendedPlants.map((plant) => (
                                    <div key={plant.name} className="p-4 bg-sand-100">
                                        <h3 className="font-bold text-brand-primary text-sm mb-1">{plant.name}</h3>
                                        <p className="text-sand-600 text-xs leading-relaxed">{plant.why}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Testimonial */}
                        <div className="bg-brand-primary p-8 md:p-12 text-sand-50">
                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: location.testimonial.rating }).map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-brand-secondary text-brand-secondary" />
                                ))}
                            </div>
                            <blockquote className="font-serif text-xl md:text-2xl italic mb-4 leading-relaxed">
                                &ldquo;{location.testimonial.quote}&rdquo;
                            </blockquote>
                            <p className="text-brand-secondary-light text-sm font-bold uppercase tracking-widest">
                                — {location.testimonial.author}
                            </p>
                        </div>

                        {/* FAQs */}
                        <div>
                            <h2 className="font-serif text-3xl text-brand-primary mb-8">
                                {location.name} Landscaping FAQs
                            </h2>
                            <Accordion type="single" collapsible className="w-full">
                                {location.faqs.map((faq, i) => (
                                    <AccordionItem key={i} value={`faq-${i}`} className="border-sand-200">
                                        <AccordionTrigger className="text-left text-brand-primary font-medium hover:text-brand-primary-light">
                                            {faq.question}
                                        </AccordionTrigger>
                                        <AccordionContent className="text-sand-600 leading-relaxed">
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>

                        {/* Map */}
                        {process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY && (
                            <div>
                                <h2 className="font-serif text-3xl text-brand-primary mb-8">
                                    Find Us Near {location.name}
                                </h2>
                                <div className="aspect-video bg-sand-200">
                                    <iframe
                                        src={mapSrc}
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title={`Map of ${location.name}, FL`}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-28 space-y-8">
                            <div className="bg-brand-primary p-8 text-sand-50">
                                <h3 className="font-serif text-2xl mb-4">
                                    Get a Free Quote in {location.name}
                                </h3>
                                <p className="text-sand-200 text-sm mb-6">
                                    Ready to transform your {location.name} property? Contact us for a free on-site consultation.
                                </p>
                                <Button asChild className="w-full bg-brand-secondary hover:bg-brand-secondary-light text-brand-primary font-bold rounded-none py-6">
                                    <Link href={`/contact?city=${location.slug}`}>Request a Quote</Link>
                                </Button>
                                <div className="mt-4 text-center">
                                    <a href={BUSINESS.phoneHref} className="text-brand-secondary-light hover:text-brand-secondary text-sm font-bold transition-colors">
                                        Or call {BUSINESS.phone}
                                    </a>
                                </div>
                            </div>

                            <div className="bg-sand-100 p-8">
                                <h3 className="font-serif text-xl text-brand-primary mb-6">All Service Areas</h3>
                                <ul className="space-y-2">
                                    {locations.map((l) => (
                                        <li key={l.slug}>
                                            <Link
                                                href={`/areas/${l.slug}`}
                                                className={`flex items-center gap-2 text-sm transition-colors ${l.slug === slug ? "text-brand-primary font-bold" : "text-sand-600 hover:text-brand-primary"}`}
                                            >
                                                <MapPin className="w-3 h-3 text-brand-secondary" />
                                                {l.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <CTABanner />
        </div>
    );
}
