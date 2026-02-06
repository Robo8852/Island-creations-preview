import { CTABanner } from "@/components/shared/CTABanner";
import { BUSINESS } from "@/lib/constants";

export default function AboutPage() {
    return (
        <div className="pt-32">
            <div className="container mx-auto px-6 mb-24">
                <div className="max-w-4xl mx-auto">
                    <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block underline decoration-brand-secondary underline-offset-8 text-center">
                        Our Story
                    </span>
                    <h1 className="font-serif text-4xl md:text-7xl text-brand-primary mb-12 text-center">
                        About Island Creations
                    </h1>

                    <div className="aspect-video bg-sand-200 mb-16 relative overflow-hidden group">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=1200')" }}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sand-700 leading-relaxed uppercase tracking-wider text-sm">
                        <div>
                            <p className="mb-6">
                                Island Creations was founded with a passion for transforming Florida's coastal properties into stunning outdoor living spaces. Based in Sarasota, we specialize in landscapes that thrive in the unique Gulf Coast environment - salt air, sandy soil, intense sun, and hurricane seasons.
                            </p>
                            <p>
                                We combine tropical aesthetics with practical, low-maintenance design, using native and salt-tolerant plants. Our team understands the specific challenges of barrier island properties, waterfront homes, and HOA communities throughout the region.
                            </p>
                        </div>
                        <div>
                            <p className="mb-6">
                                Our approach is rooted in quality and sustainability. We believe that a beautiful landscape should not only enhance your home's value but also support the local ecosystem. By prioritizing Florida-friendly species, we create gardens that require less water and maintenance while providing year-round beauty.
                            </p>
                            <p>
                                Since {BUSINESS.foundedYear}, we have been dedicated to excellence in every project, from small residential renovations to large-scale commercial installations.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <CTABanner />
        </div>
    );
}
