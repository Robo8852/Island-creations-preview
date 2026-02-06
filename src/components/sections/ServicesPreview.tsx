"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layout, Hammer, Droplets, Scissors, Trees, Flower2, Sun, Layers, Building2, Waves } from "lucide-react";
import { services } from "@/data/services";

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

export function ServicesPreview() {
    return (
        <section className="py-24 bg-sand-50 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block underline decoration-brand-secondary underline-offset-8">
                            Expertise
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-primary">
                            What We Do
                        </h2>
                    </div>
                    <Link
                        href="/services"
                        className="group flex items-center gap-2 text-sm uppercase tracking-widest font-bold text-brand-primary hover:text-brand-secondary transition-colors"
                    >
                        View All Services
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.slice(0, 6).map((service, index) => {
                        const Icon = ICON_MAP[service.icon] || Layout;
                        return (
                            <motion.div
                                key={service.slug}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link
                                    href={`/services/${service.slug}`}
                                    className="group block p-6 md:p-10 bg-white border border-sand-200 hover:border-brand-secondary/30 transition-all hover:shadow-2xl hover:shadow-brand-primary/5 h-full relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                                        <Icon className="w-32 h-32" />
                                    </div>

                                    <div className="relative z-10">
                                        <div className="w-12 h-12 bg-sand-100 flex items-center justify-center mb-8 group-hover:bg-brand-secondary transition-colors text-brand-primary group-hover:text-sand-50">
                                            <Icon className="w-6 h-6" />
                                        </div>

                                        <h3 className="font-serif text-2xl mb-4 text-brand-primary">
                                            {service.name}
                                        </h3>

                                        <p className="text-sand-600 text-sm leading-relaxed mb-8">
                                            {service.shortDescription}
                                        </p>

                                        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-brand-secondary group-hover:text-brand-primary transition-colors">
                                            Learn More <ArrowRight className="w-3 h-3" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
