import {
    Body,
    Container,
    Head,
    Heading,
    Html,
    Preview,
    Section,
    Text,
    Button,
} from '@react-email/components';
import * as React from 'react';

interface OrderStatusUpdateEmailProps {
    customerName: string;
    orderId: number;
    status: string;
    trackingNumber?: string;
    carrier?: string;
}

const statusMessages: Record<string, { title: string; description: string; emoji: string }> = {
    processing: {
        title: 'Siparişiniz Hazırlanıyor',
        description: 'Siparişiniz şu anda hazırlanmaktadır.',
        emoji: '📦',
    },
    shipped: {
        title: 'Siparişiniz Kargoya Verildi',
        description: 'Siparişiniz kargoya teslim edildi ve size ulaşmak üzere yola çıktı.',
        emoji: '🚚',
    },
    delivered: {
        title: 'Siparişiniz Teslim Edildi',
        description: 'Siparişiniz başarıyla teslim edildi. Alışverişinizin keyfini çıkarın!',
        emoji: '✅',
    },
};

export default function OrderStatusUpdateEmail({
    customerName,
    orderId,
    status,
    trackingNumber,
    carrier,
}: OrderStatusUpdateEmailProps) {
    const statusInfo = statusMessages[status] || statusMessages.processing;

    return (
        <Html>
            <Head />
            <Preview>{statusInfo.title} - #{orderId.toString()}</Preview>
            <Body style={main}>
                <Container style={container}>
                    {/* Header */}
                    <Section style={header}>
                        <Heading style={h1}>RIMA VINTAGE</Heading>
                    </Section>

                    {/* Main Content */}
                    <Section style={content}>
                        <div style={emojiBox}>
                            <Text style={emoji}>{statusInfo.emoji}</Text>
                        </div>
                        <Heading style={h2}>{statusInfo.title}</Heading>
                        <Text style={text}>
                            Merhaba {customerName},
                        </Text>
                        <Text style={text}>
                            {statusInfo.description}
                        </Text>

                        {/* Order Info */}
                        <Section style={orderBox}>
                            <Text style={orderInfo}>
                                <strong>Sipariş No:</strong> #{orderId}
                            </Text>
                            <Text style={orderInfo}>
                                <strong>Durum:</strong> {statusInfo.title}
                            </Text>
                            {trackingNumber && carrier && (
                                <>
                                    <Text style={orderInfo}>
                                        <strong>Kargo Firması:</strong> {carrier}
                                    </Text>
                                    <Text style={orderInfo}>
                                        <strong>Takip No:</strong> {trackingNumber}
                                    </Text>
                                </>
                            )}
                        </Section>

                        {/* CTA Button */}
                        <Section style={buttonSection}>
                            <Button
                                style={button}
                                href={`${process.env.NEXT_PUBLIC_APP_URL}/account/orders`}
                            >
                                Siparişimi Görüntüle
                            </Button>
                        </Section>
                    </Section>

                    {/* Footer */}
                    <Section style={footer}>
                        <Text style={footerText}>
                            Sorularınız için bize ulaşabilirsiniz.
                        </Text>
                        <Text style={footerText}>
                            © 2025 Rima Vintage. Tüm hakları saklıdır.
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}

// Styles
const main = {
    backgroundColor: '#f6f6f6',
    fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
    backgroundColor: '#ffffff',
    margin: '0 auto',
    padding: '20px 0',
    maxWidth: '600px',
};

const header = {
    padding: '30px 40px',
    textAlign: 'center' as const,
    borderBottom: '1px solid #eaeaea',
};

const h1 = {
    color: '#000',
    fontSize: '24px',
    fontWeight: '300',
    letterSpacing: '0.3em',
    margin: '0',
};

const content = {
    padding: '40px',
};

const emojiBox = {
    textAlign: 'center' as const,
    margin: '0 0 20px',
};

const emoji = {
    fontSize: '48px',
    margin: '0',
};

const h2 = {
    color: '#000',
    fontSize: '20px',
    fontWeight: '400',
    margin: '0 0 20px',
    textAlign: 'center' as const,
};

const text = {
    color: '#666',
    fontSize: '14px',
    lineHeight: '24px',
    margin: '0 0 10px',
};

const orderBox = {
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
    padding: '20px',
    margin: '20px 0',
};

const orderInfo = {
    fontSize: '14px',
    color: '#666',
    margin: '5px 0',
};

const buttonSection = {
    textAlign: 'center' as const,
    margin: '30px 0',
};

const button = {
    backgroundColor: '#000',
    borderRadius: '4px',
    color: '#fff',
    fontSize: '14px',
    fontWeight: '500',
    textDecoration: 'none',
    textAlign: 'center' as const,
    display: 'inline-block',
    padding: '12px 30px',
    letterSpacing: '0.1em',
};

const footer = {
    padding: '20px 40px',
    borderTop: '1px solid #eaeaea',
    textAlign: 'center' as const,
};

const footerText = {
    color: '#999',
    fontSize: '12px',
    margin: '5px 0',
};
