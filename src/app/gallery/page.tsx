"use client";

import { useState } from "react";
import Image from "next/image";
import Masonry from "react-masonry-css";
import { Maximize2, X } from "lucide-react";
import { galleryItems } from "@/data/gallery-items";
import { CTABanner } from "@/components/shared/CTABanner";
import { cn } from "@/lib/utils";

const breakpointColumnsObj = {
    default: 3,
    1100: 2,
    700: 1
};

export default function GalleryPage() {
    const [filter, setFilter] = useState("all");

    const filteredItems = filter === "all"
        ? galleryItems
        : galleryItems.filter(item => item.category === filter);

    const categories = ["all", ...Array.from(new Set(galleryItems.map(i => i.category)))];

    return (
        <div className="pt-32">
            <div className="container mx-auto px-6 mb-24">
                <div className="text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block underline decoration-brand-secondary underline-offset-8">
                        Portfolio
                    </span>
                    <h1 className="font-serif text-4xl md:text-7xl text-brand-primary mb-8">
                        Our Work
                    </h1>

                    {/* Filters */}
                    <div className="flex flex-wrap justify-center gap-4 mt-12">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={cn(
                                    "px-6 py-2 text-[10px] uppercase tracking-widest font-bold transition-all border",
                                    filter === cat
                                        ? "bg-brand-primary text-white border-brand-primary"
                                        : "bg-transparent text-brand-primary border-sand-300 hover:border-brand-primary"
                                )}
                            >
                                {cat.replace("-", " ")}
                            </button>
                        ))}
                    </div>
                </div>

                <Masonry
                    breakpointCols={breakpointColumnsObj}
                    className="flex -ml-6 w-auto"
                    columnClassName="pl-6 bg-clip-padding"
                >
                    {filteredItems.map((item) => (
                        <div key={item.id} className="mb-6 group relative overflow-hidden bg-sand-200 aspect-[4/5]">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-brand-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                                <span className="text-[10px] uppercase tracking-widest text-brand-secondary-light mb-1">
                                    {item.location}
                                </span>
                                <h3 className="font-serif text-xl">{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </Masonry>
            </div>

            <CTABanner />
        </div>
    );
}
