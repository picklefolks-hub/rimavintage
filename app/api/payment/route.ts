import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import iyzipay from '@/lib/iyzico';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { items, shippingDetails, total } = body;

        // Get user from session
        const cookieStore = await cookies();
        const sessionCookie = cookieStore.get('session');

        let userId = null;
        let userEmail = '';
        let userName = '';

        if (sessionCookie) {
            try {
                const secret = new TextEncoder().encode(
                    process.env.JWT_SECRET || 'your-secret-key-change-in-production'
                );
                const { payload } = await jwtVerify(sessionCookie.value, secret);
                userId = payload.userId as number;
                userEmail = payload.email as string;
                // We might need to fetch user name from DB if not in payload, 
                // but for now let's use shipping details or a placeholder
                userName = shippingDetails.firstName + ' ' + shippingDetails.lastName;
            } catch (e) {
                console.error('Session verification failed', e);
            }
        }

        if (!userId) {
            // For guest checkout or if session is invalid, we might want to handle it differently.
            // For now, let's assume we need a user, or create a guest user/order.
            // But the requirement implies logged in users or at least capturing info.
            // Let's proceed with creating an order even if userId is null (if schema allows) or require login.
            // The schema for Order usually requires a user or at least customer info.
            // Let's check schema later. For now, assuming we have customer info in body.
        }

        // Create Order in DB
        const order = await prisma.order.create({
            data: {
                userId: userId ? parseInt(userId.toString()) : null, // If schema allows null
                customerName: `${shippingDetails.firstName} ${shippingDetails.lastName}`,
                customerEmail: shippingDetails.email,
                customerPhone: shippingDetails.phone,
                shippingAddress: shippingDetails.address,
                city: shippingDetails.city,
                postalCode: shippingDetails.zipCode,
                country: shippingDetails.country,
                total: parseFloat(total),
                status: 'PENDING',
                orderItems: {
                    create: items.map((item: any) => ({
                        productId: item.id,
                        quantity: item.quantity,
                        price: item.price
                    }))
                }
            }
        });

        // Prepare Iyzico Request
        const requestData = {
            locale: 'tr',
            conversationId: order.id.toString(),
            price: total.toString(),
            paidPrice: total.toString(),
            currency: 'TRY',
            basketId: order.id.toString(),
            paymentGroup: 'PRODUCT',
            callbackUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/payment/callback`,
            enabledInstallments: [1, 2, 3, 6, 9],
            buyer: {
                id: userId ? userId.toString() : 'guest-' + Date.now(),
                name: shippingDetails.firstName,
                surname: shippingDetails.lastName,
                gsmNumber: shippingDetails.phone,
                email: shippingDetails.email,
                identityNumber: '11111111111', // Placeholder for sandbox
                lastLoginDate: '2015-10-05 12:43:35',
                registrationDate: '2013-04-21 15:12:09',
                registrationAddress: shippingDetails.address,
                ip: '85.34.78.112', // Should get real IP
                city: shippingDetails.city,
                country: shippingDetails.country,
                zipCode: shippingDetails.zipCode
            },
            shippingAddress: {
                contactName: `${shippingDetails.firstName} ${shippingDetails.lastName}`,
                city: shippingDetails.city,
                country: shippingDetails.country,
                address: shippingDetails.address,
                zipCode: shippingDetails.zipCode
            },
            billingAddress: {
                contactName: `${shippingDetails.firstName} ${shippingDetails.lastName}`,
                city: shippingDetails.city,
                country: shippingDetails.country,
                address: shippingDetails.address,
                zipCode: shippingDetails.zipCode
            },
            basketItems: items.map((item: any) => ({
                id: item.id.toString(),
                name: item.name,
                category1: item.category || 'General',
                itemType: 'PHYSICAL',
                price: item.price.toString()
            }))
        };

        return new Promise((resolve) => {
            iyzipay.checkoutFormInitialize.create(requestData, (err: any, result: any) => {
                if (err) {
                    resolve(NextResponse.json({ error: err }, { status: 500 }));
                } else {
                    resolve(NextResponse.json(result));
                }
            });
        });

    } catch (error) {
        console.error('Payment initialization error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
