import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// POST - Create new order
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { customerInfo, items, total } = body;

        // Create order with items
        const order = await prisma.order.create({
            data: {
                customerName: `${customerInfo.firstName} ${customerInfo.lastName}`,
                customerEmail: customerInfo.email,
                customerPhone: customerInfo.phone,
                shippingAddress: customerInfo.address,
                city: customerInfo.city,
                postalCode: customerInfo.postalCode,
                country: customerInfo.country,
                total,
                orderItems: {
                    create: items.map((item: any) => ({
                        productId: item.id,
                        quantity: item.quantity,
                        price: item.price,
                    })),
                },
            },
            include: {
                orderItems: true,
            },
        });

        // Update product stock
        for (const item of items) {
            await prisma.product.update({
                where: { id: item.id },
                data: {
                    stock: {
                        decrement: item.quantity,
                    },
                },
            });
        }

        return NextResponse.json(order);
    } catch (error) {
        console.error('Order creation error:', error);
        return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
    }
}
