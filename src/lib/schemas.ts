import { z } from "zod";

export const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    phone: z
        .string()
        .optional()
        .refine(
            (val) => !val || /^[\d\s\-\(\)\+]{7,15}$/.test(val),
            "Please enter a valid phone number"
        ),
    service: z.string().min(1, "Please select a service"),
    city: z.string().min(1, "Please select your area"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
