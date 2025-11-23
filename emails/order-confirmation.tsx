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
    Hr,
} from '@react-email/components';
import * as React from 'react';

interface OrderConfirmationEmailProps {
    customerName: string;
    orderId: number;
    orderDate: string;
    items: Array<{
        name: string;
        quantity: number;
        price: number;
    }>;
    total: number;
    shippingAddress: string;
    city: string;
    country: string;
}

export default function OrderConfirmationEmail({
    customerName,
    orderId,
    orderDate,
    items,
    total,
    shippingAddress,
    city,
    country,
}: OrderConfirmationEmailProps) {
    return (
        <Html>
            <Head />
            <Preview>Siparişiniz alındı - #{orderId.toString()}</Preview>
            <Body style={main}>
                <Container style={container}>
                    {/* Header */}
                    <Section style={header}>
                        <Heading style={h1}>RIMA VINTAGE</Heading>
                    </Section>

                    {/* Main Content */}
                    <Section style={content}>
                        <Heading style={h2}>Siparişiniz Alındı! 🎉</Heading>
                        <Text style={text}>
                            Merhaba {customerName},
                        </Text>
                        <Text style={text}>
                            Siparişiniz için teşekkür ederiz. Siparişiniz başarıyla alındı ve en kısa sürede hazırlanacaktır.
                        </Text>

                        {/* Order Details */}
                        <Section style={orderBox}>
                            <Text style={orderTitle}>Sipariş Detayları</Text>
                            <Text style={orderInfo}>
                                <strong>Sipariş No:</strong> #{orderId}
                            </Text>
                            <Text style={orderInfo}>
                                <strong>Tarih:</strong> {orderDate}
                            </Text>
                        </Section>

                        {/* Items */}
                        <Section style={itemsSection}>
                            <Text style={itemsTitle}>Ürünler</Text>
                            {items.map((item, index) => (
                                <div key={index} style={itemRow}>
                                    <Text style={itemName}>
                                        {item.name} x {item.quantity}
                                    </Text>
                                    <Text style={itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
                                </div>
                            ))}
                            <Hr style={hr} />
                            <div style={itemRow}>
                                <Text style={totalLabel}>Toplam</Text>
                                <Text style={totalPrice}>${total.toFixed(2)}</Text>
                            </div>
                        </Section>

                        {/* Shipping Address */}
                        <Section style={addressSection}>
                            <Text style={addressTitle}>Teslimat Adresi</Text>
                            <Text style={addressText}>{shippingAddress}</Text>
                            <Text style={addressText}>{city}, {country}</Text>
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

const h2 = {
    color: '#000',
    fontSize: '20px',
    fontWeight: '400',
    margin: '0 0 20px',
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

const orderTitle = {
    fontSize: '16px',
    fontWeight: '600',
    margin: '0 0 10px',
    color: '#000',
};

const orderInfo = {
    fontSize: '14px',
    color: '#666',
    margin: '5px 0',
};

const itemsSection = {
    margin: '20px 0',
};

const itemsTitle = {
    fontSize: '16px',
    fontWeight: '600',
    margin: '0 0 15px',
    color: '#000',
};

const itemRow = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
};

const itemName = {
    fontSize: '14px',
    color: '#666',
    margin: '0',
};

const itemPrice = {
    fontSize: '14px',
    color: '#666',
    margin: '0',
    fontWeight: '500',
};

const hr = {
    borderColor: '#eaeaea',
    margin: '15px 0',
};

const totalLabel = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#000',
    margin: '0',
};

const totalPrice = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#000',
    margin: '0',
};

const addressSection = {
    margin: '20px 0',
    padding: '20px',
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
};

const addressTitle = {
    fontSize: '16px',
    fontWeight: '600',
    margin: '0 0 10px',
    color: '#000',
};

const addressText = {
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
