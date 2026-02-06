import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Calendar, Clock, ChevronRight, Tag } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { BUSINESS } from "@/lib/constants";
import { CTABanner } from "@/components/shared/CTABanner";
import { JsonLd } from "@/components/seo/json-ld";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return {};
    return {
        title: post.title,
        description: post.excerpt,
        alternates: { canonical: `${BUSINESS.url}/blog/${post.slug}` },
        openGraph: {
            title: post.title,
            description: post.excerpt,
            url: `${BUSINESS.url}/blog/${post.slug}`,
            siteName: BUSINESS.name,
            type: "article",
            publishedTime: post.date,
            images: post.image ? [{ url: post.image }] : [],
        },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) notFound();

    const allPosts = getAllPosts();
    const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

    const blogPostingSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        author: { "@type": "Organization", name: BUSINESS.name },
        publisher: { "@type": "Organization", name: BUSINESS.name, url: BUSINESS.url },
        image: post.image || undefined,
        url: `${BUSINESS.url}/blog/${post.slug}`,
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.url },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${BUSINESS.url}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: `${BUSINESS.url}/blog/${post.slug}` },
        ],
    };

    return (
        <div className="pt-32">
            <JsonLd data={blogPostingSchema} />
            <JsonLd data={breadcrumbSchema} />

            <div className="container mx-auto px-6 mb-8">
                <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-sand-500">
                    <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
                    <ChevronRight className="w-3 h-3" />
                    <Link href="/blog" className="hover:text-brand-primary transition-colors">Blog</Link>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-brand-primary font-bold truncate max-w-[200px]">{post.title}</span>
                </nav>
            </div>

            <article className="container mx-auto px-6 mb-24">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-8">
                        <div className="flex items-center gap-4 mb-6 text-xs text-sand-500 uppercase tracking-widest">
                            {post.category && (
                                <span className="flex items-center gap-1 text-brand-secondary font-bold">
                                    <Tag className="w-3 h-3" />
                                    {post.category}
                                </span>
                            )}
                            <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                            </span>
                            <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {post.readingTime}
                            </span>
                        </div>
                        <h1 className="font-serif text-4xl md:text-6xl text-brand-primary mb-8 leading-tight">
                            {post.title}
                        </h1>
                    </div>

                    {post.image && (
                        <div className="aspect-video relative overflow-hidden mb-12">
                            <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 768px"
                                priority
                            />
                        </div>
                    )}

                    <div className="prose prose-sand prose-lg max-w-none prose-headings:font-serif prose-headings:text-brand-primary prose-a:text-brand-primary prose-strong:text-brand-primary">
                        <MDXRemote source={post.content} />
                    </div>

                    {/* Author Bio */}
                    <div className="mt-16 pt-8 border-t border-sand-200">
                        <p className="text-xs uppercase tracking-widest text-sand-500 mb-2">Written by</p>
                        <p className="font-serif text-xl text-brand-primary">{post.author}</p>
                        <p className="text-sand-600 text-sm mt-1">
                            Expert coastal landscaping insights from the Island Creations team in Sarasota, FL.
                        </p>
                    </div>
                </div>

                {/* Related Posts */}
                {relatedPosts.length > 0 && (
                    <div className="max-w-5xl mx-auto mt-24">
                        <h2 className="font-serif text-3xl text-brand-primary mb-8 text-center">More Articles</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedPosts.map((rp) => (
                                <Link
                                    key={rp.slug}
                                    href={`/blog/${rp.slug}`}
                                    className="group block bg-white border border-sand-200 hover:border-brand-secondary/30 transition-all hover:shadow-xl overflow-hidden"
                                >
                                    {rp.image && (
                                        <div className="aspect-video relative overflow-hidden">
                                            <Image
                                                src={rp.image}
                                                alt={rp.title}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                            />
                                        </div>
                                    )}
                                    <div className="p-6">
                                        <h3 className="font-serif text-lg text-brand-primary group-hover:text-brand-primary-light transition-colors">
                                            {rp.title}
                                        </h3>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </article>

            <CTABanner />
        </div>
    );
}
