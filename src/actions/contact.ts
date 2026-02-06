"use server";

import { Resend } from "resend";
import { contactSchema, type ContactFormValues } from "@/lib/schemas";
import { ContactNotification } from "@/emails/contact-notification";
import { ContactConfirmation } from "@/emails/contact-confirmation";

const getResend = () => new Resend(process.env.RESEND_API_KEY!);

const FROM_EMAIL =
    process.env.FROM_EMAIL || "Island Creations <noreply@islandcreationslandscaping.com>";
const TO_EMAIL =
    process.env.CONTACT_EMAIL || "info@islandcreationslandscaping.com";

export type ContactActionResult = {
    success: boolean;
    error?: string;
};

export async function submitContact(
    formData: ContactFormValues
): Promise<ContactActionResult> {
    const parsed = contactSchema.safeParse(formData);
    if (!parsed.success) {
        return { success: false, error: "Invalid form data. Please check your entries." };
    }

    const data = parsed.data;

    try {
        const resend = getResend();
        await Promise.all([
            resend.emails.send({
                from: FROM_EMAIL,
                to: TO_EMAIL,
                subject: `New Contact: ${data.name} — ${data.service}`,
                react: ContactNotification({ data }),
            }),
            resend.emails.send({
                from: FROM_EMAIL,
                to: data.email,
                subject: "We received your message — Island Creations",
                react: ContactConfirmation({ name: data.name }),
            }),
        ]);

        return { success: true };
    } catch (err) {
        console.error("Contact form error:", err);
        return {
            success: false,
            error: "Failed to send message. Please call us directly at (941) 932-6867.",
        };
    }
}
