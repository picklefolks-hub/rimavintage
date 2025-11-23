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

interface WelcomeEmailProps {
    userName: string;
    userEmail: string;
}

export default function WelcomeEmail({
    userName,
    userEmail,
}: WelcomeEmailProps) {
    return (
        <Html>
            <Head />
            <Preview>Rima Vintage'a Hoş Geldiniz!</Preview>
            <Body style={main}>
                <Container style={container}>
                    {/* Header */}
                    <Section style={header}>
                        <Heading style={h1}>RIMA VINTAGE</Heading>
                    </Section>

                    {/* Main Content */}
                    <Section style={content}>
                        <div style={emojiBox}>
                            <Text style={emoji}>👋</Text>
                        </div>
                        <Heading style={h2}>Hoş Geldiniz!</Heading>
                        <Text style={text}>
                            Merhaba {userName},
                        </Text>
                        <Text style={text}>
                            Rima Vintage ailesine katıldığınız için çok mutluyuz! Premium vintage gözlük koleksiyonumuza göz atmaya hazır mısınız?
                        </Text>

                        {/* Features */}
                        <Section style={featuresSection}>
                            <div style={feature}>
                                <Text style={featureEmoji}>✨</Text>
                                <Text style={featureText}>
                                    <strong>Özenle Seçilmiş Koleksiyon</strong><br />
                                    Her biri benzersiz, vintage gözlükler
                                </Text>
                            </div>
                            <div style={feature}>
                                <Text style={featureEmoji}>🚚</Text>
                                <Text style={featureText}>
                                    <strong>Ücretsiz Kargo</strong><br />
                                    Tüm siparişlerde ücretsiz teslimat
                                </Text>
                            </div>
                            <div style={feature}>
                                <Text style={featureEmoji}>💎</Text>
                                <Text style={featureText}>
                                    <strong>Premium Kalite</strong><br />
                                    Güç ve zarafet bir arada
                                </Text>
                            </div>
                        </Section>

                        {/* Account Info */}
                        <Section style={accountBox}>
                            <Text style={accountTitle}>Hesap Bilgileriniz</Text>
                            <Text style={accountInfo}>
                                <strong>E-posta:</strong> {userEmail}
                            </Text>
                            <Text style={accountText}>
                                Hesabınızdan siparişlerinizi takip edebilir, favori ürünlerinizi kaydedebilirsiniz.
                            </Text>
                        </Section>

                        {/* CTA Button */}
                        <Section style={buttonSection}>
                            <Button
                                style={button}
                                href={`${process.env.NEXT_PUBLIC_APP_URL}/shop`}
                            >
                                Alışverişe Başla
                            </Button>
                        </Section>

                        <Text style={text}>
                            İyi alışverişler dileriz! 🎉
                        </Text>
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

const featuresSection = {
    margin: '30px 0',
};

const feature = {
    display: 'flex',
    alignItems: 'flex-start',
    marginBottom: '20px',
};

const featureEmoji = {
    fontSize: '24px',
    marginRight: '15px',
    marginTop: '0',
    marginBottom: '0',
};

const featureText = {
    fontSize: '14px',
    color: '#666',
    lineHeight: '20px',
    margin: '0',
};

const accountBox = {
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
    padding: '20px',
    margin: '20px 0',
};

const accountTitle = {
    fontSize: '16px',
    fontWeight: '600',
    margin: '0 0 10px',
    color: '#000',
};

const accountInfo = {
    fontSize: '14px',
    color: '#666',
    margin: '5px 0',
};

const accountText = {
    fontSize: '13px',
    color: '#999',
    margin: '10px 0 0',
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
