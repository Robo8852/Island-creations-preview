"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Maximize2 } from "lucide-react";
import { galleryItems } from "@/data/gallery-items";

export function GalleryPreview() {
    return (
        <section className="py-24 bg-sand-50 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block">
                            Portfolio
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-primary">
                            Our Recent Work
                        </h2>
                    </div>
                    <Link
                        href="/gallery"
                        className="group flex items-center gap-2 text-sm uppercase tracking-widest font-bold text-brand-primary hover:text-brand-secondary transition-colors"
                    >
                        View Full Gallery
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryItems.slice(0, 3).map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative aspect-[4/5] overflow-hidden"
                        >
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
                                <span className="text-[10px] uppercase tracking-[0.3em] mb-2 text-brand-secondary-light">
                                    {item.location}
                                </span>
                                <h3 className="font-serif text-2xl mb-4">{item.title}</h3>
                                <Link
                                    href="/gallery"
                                    className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold"
                                >
                                    <Maximize2 className="w-4 h-4" /> Expand View
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
