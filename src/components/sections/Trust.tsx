import { Award, ShieldCheck, Map, Calculator } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

const FEATURES = [
    {
        icon: Award,
        title: "10+ Years Experience",
        text: "Decades of expertise in Florida's unique coastal environment."
    },
    {
        icon: ShieldCheck,
        title: BUSINESS.license,
        text: "Full peace of mind with comprehensive specialized coverage."
    },
    {
        icon: Map,
        title: "Coastal Specialists",
        text: "We know exactly what survives the salt air and sandy soil."
    },
    {
        icon: Calculator,
        title: "Free Estimates",
        text: "Detailed, transparent pricing with no hidden surprises."
    }
];

export function Trust() {
    return (
        <section className="py-24 bg-brand-primary text-sand-50">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {FEATURES.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            <div className="w-16 h-16 bg-brand-primary-light flex items-center justify-center mb-6 group-hover:bg-brand-secondary transition-colors text-sand-50 transition-transform hover:scale-110">
                                <feature.icon className="w-8 h-8" />
                            </div>
                            <h3 className="font-serif text-xl mb-4 group-hover:text-brand-secondary-light transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-sand-300 text-sm leading-relaxed max-w-xs uppercase tracking-wider">
                                {feature.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
