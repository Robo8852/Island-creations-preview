"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Layout,
    Hammer,
    Droplets,
    Scissors,
    Trees,
    Flower2,
    Sun,
    Layers,
    Building2,
    Waves,
} from "lucide-react";
import { services } from "@/data/services";
import { CTABanner } from "@/components/shared/CTABanner";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
    Layout,
    Hammer,
    Droplets,
    Scissors,
    Trees,
    Flower2,
    Sun,
    Layers,
    Building2,
    Waves,
};

export default function ServicesPage() {
    return (
        <div className="pt-32">
            <div className="container mx-auto px-6 mb-24 text-center">
                <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block underline decoration-brand-secondary underline-offset-8">
                    Expertise
                </span>
                <h1 className="font-serif text-5xl md:text-7xl text-brand-primary mb-12">
                    Our Landscaping Services
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                    {services.map((service, index) => {
                        const Icon = ICON_MAP[service.icon] || Layout;
                        return (
                            <motion.div
                                key={service.slug}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="h-full"
                            >
                                <Link
                                    href={`/services/${service.slug}`}
                                    className="group block p-10 bg-white border border-sand-200 hover:border-brand-secondary/30 transition-all hover:shadow-2xl h-full relative"
                                >
                                    <div className="w-12 h-12 bg-sand-100 flex items-center justify-center mb-8 group-hover:bg-brand-secondary transition-colors text-brand-primary group-hover:text-sand-50">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="font-serif text-2xl mb-4 text-brand-primary">
                                        {service.name}
                                    </h3>
                                    <p className="text-sand-600 text-sm leading-relaxed mb-8">
                                        {service.shortDescription}
                                    </p>
                                    <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-secondary">
                                        View Service Details <ArrowRight className="w-3 h-3" />
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <CTABanner />
        </div>
    );
}
