"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax-lite effect */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 hover:scale-105"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=2000')",
                }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/20 to-brand-primary/60" />

            {/* Content */}
            <div className="container relative z-20 mx-auto px-6 py-24 md:py-32 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto pt-20 md:pt-0"
                >
                    <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight tracking-tight">
                        Coastal Landscaping That Transforms Your <span className="italic">Outdoor Living</span>
                    </h1>
                    <p className="text-lg md:text-xl mb-10 text-sand-100 uppercase tracking-[0.3em] font-medium max-w-2xl mx-auto">
                        Serving Sarasota, Bradenton, Anna Maria Island & Florida's Gulf Coast
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Button asChild size="lg" className="bg-brand-secondary hover:bg-brand-secondary-light text-brand-primary font-bold px-10 py-7 text-lg rounded-none transition-all hover:scale-105">
                            <Link href="/contact">Get a Free Quote</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-primary px-10 py-7 text-lg rounded-none transition-all">
                            <Link href="/gallery">View Our Work</Link>
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-[0.5em] text-white/70">Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="text-white/70"
                >
                    <ArrowDown className="w-5 h-5" />
                </motion.div>
            </motion.div>
        </section>
    );
}
