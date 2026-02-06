import { NextResponse } from "next/server";
import { submitContact } from "@/actions/contact";
import { contactSchema } from "@/lib/schemas";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const parsed = contactSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json(
                { success: false, error: "Invalid form data" },
                { status: 400 }
            );
        }

        const result = await submitContact(parsed.data);
        return NextResponse.json(result, { status: result.success ? 200 : 500 });
    } catch {
        return NextResponse.json(
            { success: false, error: "Server error. Please call us at (941) 932-6867." },
            { status: 500 }
        );
    }
}
