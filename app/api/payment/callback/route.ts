import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import iyzipay from '@/lib/iyzico';
import { sendEmail } from '@/lib/email';
import OrderConfirmationEmail from '@/emails/order-confirmation';

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const token = formData.get('token');

        if (!token) {
            return NextResponse.redirect(new URL('/checkout?error=missing_token', request.url));
        }

        return new Promise((resolve) => {
            iyzipay.checkoutForm.retrieve({
                locale: 'tr',
                conversationId: '123456789', // Ideally passed or retrieved
                token: token.toString()
            }, async (err: any, result: any) => {
                if (err) {
                    console.error('Iyzico retrieve error:', err);
                    resolve(NextResponse.redirect(new URL('/checkout?error=payment_failed', request.url)));
                    return;
                }

                if (result.status === 'success' && result.paymentStatus === 'SUCCESS') {
                    const orderId = result.basketId;

                    // Update order status and get full order details
                    const order = await prisma.order.update({
                        where: { id: parseInt(orderId) },
                        data: { status: 'PAID' },
                        include: {
                            orderItems: {
                                include: {
                                    product: true
                                }
                            }
                        }
                    });

                    // Send order confirmation email
                    try {
                        await sendEmail({
                            to: order.customerEmail,
                            subject: `Siparişiniz Alındı - #${order.id}`,
                            react: OrderConfirmationEmail({
                                customerName: order.customerName,
                                orderId: order.id,
                                orderDate: new Date(order.createdAt).toLocaleDateString('tr-TR'),
                                items: order.orderItems.map(item => ({
                                    name: item.product.name,
                                    quantity: item.quantity,
                                    price: item.price
                                })),
                                total: order.total,
                                shippingAddress: order.shippingAddress,
                                city: order.city,
                                country: order.country
                            })
                        });
                    } catch (emailError) {
                        console.error('Failed to send order confirmation email:', emailError);
                    }

                    // Redirect to success page
                    resolve(NextResponse.redirect(new URL(`/order-confirmation?orderId=${orderId}`, request.url)));
                } else {
                    console.error('Payment failed:', result.errorMessage);
                    // Update order status to failed if needed
                    if (result.basketId) {
                        await prisma.order.update({
                            where: { id: parseInt(result.basketId) },
                            data: { status: 'CANCELLED' } // Or FAILED if you have it
                        });
                    }
                    resolve(NextResponse.redirect(new URL('/checkout?error=payment_failed', request.url)));
                }
            });
        });

    } catch (error) {
        console.error('Callback error:', error);
        return NextResponse.redirect(new URL('/checkout?error=system_error', request.url));
    }
}
