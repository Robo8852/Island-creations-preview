import {
    Html,
    Head,
    Body,
    Container,
    Section,
    Text,
    Heading,
    Hr,
} from "@react-email/components";
import type { ContactFormValues } from "@/lib/schemas";

interface Props {
    data: ContactFormValues;
}

export function ContactNotification({ data }: Props) {
    return (
        <Html>
            <Head />
            <Body style={{ backgroundColor: "#FDFBF7", fontFamily: "sans-serif" }}>
                <Container style={{ maxWidth: 560, margin: "0 auto", padding: "40px 20px" }}>
                    <Heading style={{ color: "#0C4A4E", fontSize: 24 }}>
                        New Contact Form Submission
                    </Heading>
                    <Hr style={{ borderColor: "#EDE5D8" }} />
                    <Section style={{ marginTop: 24 }}>
                        <Text style={{ fontSize: 14, color: "#6B604D", marginBottom: 4 }}>
                            <strong>Name:</strong> {data.name}
                        </Text>
                        <Text style={{ fontSize: 14, color: "#6B604D", marginBottom: 4 }}>
                            <strong>Email:</strong> {data.email}
                        </Text>
                        {data.phone && (
                            <Text style={{ fontSize: 14, color: "#6B604D", marginBottom: 4 }}>
                                <strong>Phone:</strong> {data.phone}
                            </Text>
                        )}
                        <Text style={{ fontSize: 14, color: "#6B604D", marginBottom: 4 }}>
                            <strong>Service:</strong> {data.service}
                        </Text>
                        <Text style={{ fontSize: 14, color: "#6B604D", marginBottom: 4 }}>
                            <strong>Area:</strong> {data.city}
                        </Text>
                    </Section>
                    <Hr style={{ borderColor: "#EDE5D8" }} />
                    <Section style={{ marginTop: 16 }}>
                        <Text style={{ fontSize: 14, color: "#6B604D", fontWeight: "bold" }}>
                            Message:
                        </Text>
                        <Text
                            style={{
                                fontSize: 14,
                                color: "#2E2A22",
                                backgroundColor: "#F7F3EB",
                                padding: 16,
                                borderRadius: 4,
                                whiteSpace: "pre-wrap",
                            }}
                        >
                            {data.message}
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}

export default ContactNotification;
