import {
    Html,
    Head,
    Body,
    Container,
    Section,
    Text,
    Heading,
    Hr,
    Link,
} from "@react-email/components";

interface Props {
    name: string;
}

export function ContactConfirmation({ name }: Props) {
    return (
        <Html>
            <Head />
            <Body style={{ backgroundColor: "#FDFBF7", fontFamily: "sans-serif" }}>
                <Container style={{ maxWidth: 560, margin: "0 auto", padding: "40px 20px" }}>
                    <Heading style={{ color: "#0C4A4E", fontSize: 24 }}>
                        Thank You, {name}!
                    </Heading>
                    <Hr style={{ borderColor: "#EDE5D8" }} />
                    <Section style={{ marginTop: 24 }}>
                        <Text style={{ fontSize: 14, color: "#2E2A22", lineHeight: 1.6 }}>
                            We received your message and will get back to you within one
                            business day. If your project is urgent, please call us directly.
                        </Text>
                        <Text
                            style={{
                                fontSize: 20,
                                color: "#0C4A4E",
                                fontWeight: "bold",
                                textAlign: "center" as const,
                                marginTop: 24,
                            }}
                        >
                            <Link href="tel:+19419326867" style={{ color: "#0C4A4E" }}>
                                (941) 932-6867
                            </Link>
                        </Text>
                    </Section>
                    <Hr style={{ borderColor: "#EDE5D8", marginTop: 32 }} />
                    <Text style={{ fontSize: 12, color: "#A89A7E", textAlign: "center" as const }}>
                        Island Creations &bull; Coastal Landscaping &amp; Design
                        <br />
                        5634 Timber Lake Dr, Sarasota, FL 34243
                    </Text>
                </Container>
            </Body>
        </Html>
    );
}

export default ContactConfirmation;
