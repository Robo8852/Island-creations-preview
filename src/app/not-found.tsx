import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="pt-32 pb-24">
            <div className="container mx-auto px-6 text-center">
                <p className="text-8xl font-serif text-brand-secondary mb-4">404</p>
                <h1 className="font-serif text-4xl md:text-5xl text-brand-primary mb-6">
                    Page Not Found
                </h1>
                <p className="text-sand-600 mb-12 max-w-md mx-auto">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button asChild className="bg-brand-primary hover:bg-brand-primary-light text-white rounded-none px-8 py-6 font-bold uppercase tracking-widest">
                        <Link href="/">Go Home</Link>
                    </Button>
                    <Button asChild variant="outline" className="rounded-none px-8 py-6 font-bold uppercase tracking-widest border-sand-300">
                        <Link href="/contact">Contact Us</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
