"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Phone, MapPin, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { contactSchema, type ContactFormValues } from "@/lib/schemas";
import { submitContact } from "@/actions/contact";

export default function ContactPage() {
    const [isPending, startTransition] = useTransition();
    const [result, setResult] = useState<{ success: boolean; error?: string } | null>(null);

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            service: "",
            city: "",
            message: "",
        },
    });

    const onSubmit = (data: ContactFormValues) => {
        setResult(null);
        startTransition(async () => {
            const res = await submitContact(data);
            setResult(res);
            if (res.success) {
                form.reset();
            }
        });
    };

    return (
        <div className="pt-32">
            <div className="container mx-auto px-6 mb-24">
                <div className="text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.5em] text-brand-secondary font-bold mb-4 block underline decoration-brand-secondary underline-offset-8">
                        Get In Touch
                    </span>
                    <h1 className="font-serif text-4xl md:text-7xl text-brand-primary mb-8">
                        Contact Us
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Contact Information */}
                    <div className="bg-sand-100 p-10 md:p-16">
                        <h2 className="font-serif text-3xl text-brand-primary mb-10">Direct Contact</h2>

                        <div className="space-y-10">
                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-white flex items-center justify-center shrink-0">
                                    <Phone className="w-5 h-5 text-brand-secondary" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-brand-primary uppercase tracking-widest text-xs mb-2">Call Any Time</h4>
                                    <a href={BUSINESS.phoneHref} className="text-xl font-serif hover:text-brand-secondary transition-colors">{BUSINESS.phone}</a>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-white flex items-center justify-center shrink-0">
                                    <Mail className="w-5 h-5 text-brand-secondary" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-brand-primary uppercase tracking-widest text-xs mb-2">Email Us</h4>
                                    <a href={`mailto:${BUSINESS.email}`} className="text-xl font-serif hover:text-brand-secondary transition-colors break-all">{BUSINESS.email}</a>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-white flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 text-brand-secondary" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-brand-primary uppercase tracking-widest text-xs mb-2">Visit Our Office</h4>
                                    <p className="text-sand-700 leading-relaxed uppercase tracking-wider text-sm">{BUSINESS.address.full}</p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-white flex items-center justify-center shrink-0">
                                    <Clock className="w-5 h-5 text-brand-secondary" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-brand-primary uppercase tracking-widest text-xs mb-2">Office Hours</h4>
                                    <p className="text-sand-700 leading-relaxed uppercase tracking-wider text-sm">Mon-Fri: {BUSINESS.hours.weekdays}</p>
                                    <p className="text-sand-700 leading-relaxed uppercase tracking-wider text-sm">Sat: {BUSINESS.hours.saturday}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-16 pt-16 border-t border-sand-200">
                            <p className="text-[10px] uppercase tracking-[0.4em] text-sand-500 font-bold mb-4">License Information</p>
                            <p className="text-sm font-bold text-brand-primary">{BUSINESS.license}</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <h2 className="font-serif text-3xl text-brand-primary mb-10">Request a Free Quote</h2>

                        {result?.success && (
                            <div className="flex items-start gap-3 p-6 bg-palm/10 border border-palm/20 mb-8">
                                <CheckCircle2 className="w-5 h-5 text-palm shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-bold text-palm text-sm">Message Sent Successfully!</p>
                                    <p className="text-palm/80 text-sm mt-1">We&apos;ll get back to you within one business day.</p>
                                </div>
                            </div>
                        )}

                        {result && !result.success && (
                            <div className="flex items-start gap-3 p-6 bg-red-50 border border-red-200 mb-8">
                                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-bold text-red-700 text-sm">Something went wrong</p>
                                    <p className="text-red-600 text-sm mt-1">{result.error}</p>
                                </div>
                            </div>
                        )}

                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-[10px] uppercase tracking-widest font-bold">Full Name</Label>
                                    <Input id="name" {...form.register("name")} className="rounded-none border-sand-200 focus:border-brand-primary" placeholder="Your Name" />
                                    {form.formState.errors.name && <p className="text-xs text-red-500">{form.formState.errors.name.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold">Email Address</Label>
                                    <Input id="email" {...form.register("email")} className="rounded-none border-sand-200 focus:border-brand-primary" placeholder="Email@example.com" />
                                    {form.formState.errors.email && <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="phone" className="text-[10px] uppercase tracking-widest font-bold">Phone Number (Optional)</Label>
                                    <Input id="phone" {...form.register("phone")} className="rounded-none border-sand-200 focus:border-brand-primary" placeholder="(941) 000-0000" />
                                    {form.formState.errors.phone && <p className="text-xs text-red-500">{form.formState.errors.phone.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[10px] uppercase tracking-widest font-bold">Service Interested In</Label>
                                    <Select onValueChange={(v) => form.setValue("service", v)}>
                                        <SelectTrigger className="rounded-none border-sand-200">
                                            <SelectValue placeholder="Select a service" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {services.map(s => <SelectItem key={s.slug} value={s.slug}>{s.name}</SelectItem>)}
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {form.formState.errors.service && <p className="text-xs text-red-500">{form.formState.errors.service.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-[10px] uppercase tracking-widest font-bold">Your City / Area</Label>
                                <Select onValueChange={(v) => form.setValue("city", v)}>
                                    <SelectTrigger className="rounded-none border-sand-200">
                                        <SelectValue placeholder="Select your location" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {locations.map(l => <SelectItem key={l.slug} value={l.slug}>{l.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                                {form.formState.errors.city && <p className="text-xs text-red-500">{form.formState.errors.city.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="message" className="text-[10px] uppercase tracking-widest font-bold">Project Details</Label>
                                <Textarea id="message" {...form.register("message")} className="rounded-none border-sand-200 focus:border-brand-primary min-h-[150px]" placeholder="Tell us about your project goals..." />
                                {form.formState.errors.message && <p className="text-xs text-red-500">{form.formState.errors.message.message}</p>}
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                disabled={isPending}
                                className="w-full bg-brand-primary hover:bg-brand-primary-light text-white rounded-none py-8 text-lg font-bold uppercase tracking-widest transition-all hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
                            >
                                {isPending ? "Sending..." : "Send Message"}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
