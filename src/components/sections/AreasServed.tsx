import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { locations } from "@/data/locations";

export function AreasServed() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block underline decoration-brand-secondary underline-offset-8">
                            Locations
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-primary mb-8">
                            Serving Florida's Gulf Coast
                        </h2>
                        <p className="text-sand-600 mb-12 max-w-lg leading-relaxed uppercase tracking-wider text-sm">
                            We provide premium coastal landscaping and design services throughout Sarasota and Manatee counties, specializing in residential and commercial properties.
                        </p>

                        <div className="grid grid-cols-2 gap-y-4">
                            {locations.map((loc) => (
                                <Link
                                    key={loc.slug}
                                    href={`/areas/${loc.slug}`}
                                    className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-brand-primary hover:text-brand-secondary transition-colors group"
                                >
                                    <MapPin className="w-4 h-4 transition-transform group-hover:scale-125" />
                                    {loc.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="relative aspect-square md:aspect-video lg:aspect-square bg-sand-100 border border-sand-200 overflow-hidden group">
                        {/* Placeholder for map or styled map image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center grayscale opacity-80 group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000')" }}
                        />
                        <div className="absolute inset-0 bg-brand-primary/10 group-hover:bg-brand-primary/0 transition-colors" />

                        <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-md shadow-lg border-l-4 border-brand-secondary">
                            <h4 className="font-bold text-brand-primary uppercase tracking-widest mb-1">Our Service Radius</h4>
                            <p className="text-xs text-sand-600 uppercase tracking-widest">30 Mile Radius Around Sarasota, FL</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
