"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((c) => (c + 1) % testimonials.length);
    const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="py-24 bg-sand-100/50 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-20 opacity-[0.03] text-brand-primary pointer-events-none">
                <Quote className="w-96 h-96" />
            </div>

            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block">
                        Reviews
                    </span>
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-primary">
                        Client Testimonials
                    </h2>
                </div>

                <div className="max-w-4xl mx-auto relative px-12">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={testimonials[current].id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white p-10 md:p-16 shadow-xl border border-sand-200 text-center"
                        >
                            <div className="flex justify-center gap-1 mb-8 text-brand-secondary">
                                {[...Array(testimonials[current].rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-current" />
                                ))}
                            </div>

                            <p className="font-serif text-2xl md:text-3xl lg:text-4xl text-brand-primary mb-10 leading-snug">
                                "{testimonials[current].text}"
                            </p>

                            <div>
                                <h4 className="font-bold text-lg text-brand-primary">{testimonials[current].name}</h4>
                                <p className="text-sm uppercase tracking-widest text-brand-secondary mt-1">
                                    {testimonials[current].location}, FL
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Controls */}
                    <div className="flex justify-center gap-4 mt-12">
                        <button
                            onClick={prev}
                            className="p-3 border border-brand-primary rounded-full hover:bg-brand-primary hover:text-white transition-colors"
                            aria-label="Previous Testimonial"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={next}
                            className="p-3 border border-brand-primary rounded-full hover:bg-brand-primary hover:text-white transition-colors"
                            aria-label="Next Testimonial"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
