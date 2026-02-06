import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import { services, getServiceBySlug, getRelatedServices } from "@/data/services";
import { BUSINESS } from "@/lib/constants";
import { CTABanner } from "@/components/shared/CTABanner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceBySlug(slug);
    if (!service) return {};
    return {
        title: service.seoTitle,
        description: service.seoDescription,
        alternates: { canonical: `${BUSINESS.url}/services/${service.slug}` },
        openGraph: {
            title: service.seoTitle,
            description: service.seoDescription,
            url: `${BUSINESS.url}/services/${service.slug}`,
            siteName: BUSINESS.name,
            locale: "en_US",
            type: "website",
        },
    };
}

export default async function ServicePage({ params }: Props) {
    const { slug } = await params;
    const service = getServiceBySlug(slug);
    if (!service) notFound();

    const related = getRelatedServices(service.relatedSlugs);

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.name,
        description: service.description,
        provider: {
            "@type": "LandscapingBusiness",
            name: BUSINESS.name,
            telephone: BUSINESS.phone,
            url: BUSINESS.url,
        },
        areaServed: {
            "@type": "State",
            name: "Florida",
        },
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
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
            { "@type": "ListItem", position: 2, name: "Services", item: `${BUSINESS.url}/services` },
            { "@type": "ListItem", position: 3, name: service.name, item: `${BUSINESS.url}/services/${service.slug}` },
        ],
    };

    return (
        <div className="pt-32">
            <JsonLd data={serviceSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={breadcrumbSchema} />

            {/* Breadcrumbs */}
            <div className="container mx-auto px-6 mb-8">
                <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-sand-500">
                    <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
                    <ChevronRight className="w-3 h-3" />
                    <Link href="/services" className="hover:text-brand-primary transition-colors">Services</Link>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-brand-primary font-bold">{service.name}</span>
                </nav>
            </div>

            {/* Hero */}
            <div className="container mx-auto px-6 mb-16">
                <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block underline decoration-brand-secondary underline-offset-8">
                    Our Services
                </span>
                <h1 className="font-serif text-5xl md:text-7xl text-brand-primary mb-8">
                    {service.name}
                </h1>
                <p className="text-sand-600 text-lg md:text-xl max-w-3xl leading-relaxed">
                    {service.description}
                </p>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 mb-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <div className="prose prose-sand max-w-none mb-16">
                            {service.longDescription.split("\n\n").map((para, i) => (
                                <p key={i} className="text-sand-700 leading-relaxed mb-6">{para}</p>
                            ))}
                        </div>

                        {/* Process */}
                        <div className="mb-16">
                            <h2 className="font-serif text-3xl text-brand-primary mb-8">Our Process</h2>
                            <div className="space-y-6">
                                {service.process.map((step, i) => (
                                    <div key={i} className="flex gap-6">
                                        <div className="w-10 h-10 bg-brand-secondary text-sand-50 flex items-center justify-center shrink-0 font-bold text-sm">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-brand-primary mb-1">{step.step}</h3>
                                            <p className="text-sand-600 text-sm leading-relaxed">{step.detail}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* FAQs */}
                        <div>
                            <h2 className="font-serif text-3xl text-brand-primary mb-8">Frequently Asked Questions</h2>
                            <Accordion type="single" collapsible className="w-full">
                                {service.faqs.map((faq, i) => (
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
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-28 space-y-8">
                            {/* CTA Card */}
                            <div className="bg-brand-primary p-8 text-sand-50">
                                <h3 className="font-serif text-2xl mb-4">Ready to Get Started?</h3>
                                <p className="text-sand-200 text-sm mb-6">Contact us for a free consultation and estimate on your {service.name.toLowerCase()} project.</p>
                                <Button asChild className="w-full bg-brand-secondary hover:bg-brand-secondary-light text-brand-primary font-bold rounded-none py-6">
                                    <Link href="/contact">Get a Free Quote</Link>
                                </Button>
                                <div className="mt-4 text-center">
                                    <a href={BUSINESS.phoneHref} className="text-brand-secondary-light hover:text-brand-secondary text-sm font-bold transition-colors">
                                        Or call {BUSINESS.phone}
                                    </a>
                                </div>
                            </div>

                            {/* Why Choose Us */}
                            <div className="bg-sand-100 p-8">
                                <h3 className="font-serif text-xl text-brand-primary mb-6">Why Island Creations?</h3>
                                <ul className="space-y-3">
                                    {["10+ years Gulf Coast experience", "Licensed & insured", "Coastal environment specialists", "Free estimates"].map((item) => (
                                        <li key={item} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                                            <span className="text-sm text-sand-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Related Services */}
                            {related.length > 0 && (
                                <div className="bg-sand-100 p-8">
                                    <h3 className="font-serif text-xl text-brand-primary mb-6">Related Services</h3>
                                    <ul className="space-y-3">
                                        {related.map((r) => (
                                            <li key={r.slug}>
                                                <Link
                                                    href={`/services/${r.slug}`}
                                                    className="flex items-center gap-2 text-sm text-sand-700 hover:text-brand-primary transition-colors"
                                                >
                                                    <ChevronRight className="w-3 h-3 text-brand-secondary" />
                                                    {r.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <CTABanner />
        </div>
    );
}
