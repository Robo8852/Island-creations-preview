import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Calendar, Clock, Tag } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { BUSINESS } from "@/lib/constants";
import { CTABanner } from "@/components/shared/CTABanner";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
    title: "Blog | Landscaping Tips & Insights",
    description: "Expert landscaping tips, plant guides, and coastal gardening insights for Florida's Gulf Coast from the Island Creations team.",
    alternates: { canonical: `${BUSINESS.url}/blog` },
};

export default function BlogPage() {
    const posts = getAllPosts();

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.url },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${BUSINESS.url}/blog` },
        ],
    };

    return (
        <div className="pt-32">
            <JsonLd data={breadcrumbSchema} />

            <div className="container mx-auto px-6 mb-24">
                <div className="text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block underline decoration-brand-secondary underline-offset-8">
                        From Our Blog
                    </span>
                    <h1 className="font-serif text-5xl md:text-7xl text-brand-primary mb-8">
                        Landscaping Tips & Insights
                    </h1>
                    <p className="text-sand-600 text-lg max-w-2xl mx-auto">
                        Expert advice on coastal landscaping, plant selection, and maintaining beautiful outdoor spaces on Florida&apos;s Gulf Coast.
                    </p>
                </div>

                {posts.length === 0 ? (
                    <p className="text-center text-sand-500">Blog posts coming soon.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post) => (
                            <Link
                                key={post.slug}
                                href={`/blog/${post.slug}`}
                                className="group block bg-white border border-sand-200 hover:border-brand-secondary/30 transition-all hover:shadow-xl overflow-hidden"
                            >
                                {post.image && (
                                    <div className="aspect-video relative overflow-hidden">
                                        <Image
                                            src={post.image}
                                            alt={post.title}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                    </div>
                                )}
                                <div className="p-8">
                                    <div className="flex items-center gap-4 mb-4 text-xs text-sand-500">
                                        {post.category && (
                                            <span className="flex items-center gap-1">
                                                <Tag className="w-3 h-3" />
                                                {post.category}
                                            </span>
                                        )}
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {post.readingTime}
                                        </span>
                                    </div>
                                    <h2 className="font-serif text-xl text-brand-primary mb-3 group-hover:text-brand-primary-light transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="text-sand-600 text-sm leading-relaxed line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            <CTABanner />
        </div>
    );
}
