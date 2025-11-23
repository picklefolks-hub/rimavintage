import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';
import OrderStatusUpdateEmail from '@/emails/order-status-update';

// PATCH - Update order status
export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { status, shippingCarrier, trackingNumber } = await request.json();

        const order = await prisma.order.update({
            where: { id: parseInt(id) },
            data: { status },
        });

        // Send status update email if status changed
        if (status && ['processing', 'shipped', 'delivered'].includes(status.toLowerCase())) {
            try {
                await sendEmail({
                    to: order.customerEmail,
                    subject: `Sipariş Durumu Güncellendi - #${order.id}`,
                    react: OrderStatusUpdateEmail({
                        customerName: order.customerName,
                        orderId: order.id,
                        status: status.toLowerCase(),
                        trackingNumber,
                        carrier: shippingCarrier
                    })
                });
            } catch (emailError) {
                console.error('Failed to send status update email:', emailError);
            }
        }

        return NextResponse.json(order);
    } catch (error) {
        console.error('Error updating order:', error);
        return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
    }
}
