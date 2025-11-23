'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';

interface Order {
    id: number;
    total: number;
    status: string;
    createdAt: string;
    orderItems: {
        id: number;
        quantity: number;
        price: number;
        product: {
            name: string;
            imageUrl: string;
        };
    }[];
}

export default function OrderHistoryPage() {
    const router = useRouter();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<{ email: string } | null>(null);

    useEffect(() => {
        // Check authentication
        fetch('/api/auth/session')
            .then((res) => res.json())
            .then((data) => {
                if (!data.user) {
                    router.push('/login');
                } else {
                    setUser(data.user);
                    fetchOrders();
                }
            });
    }, [router]);

    const fetchOrders = async () => {
        try {
            const res = await fetch('/api/orders/my-orders');
            if (res.ok) {
                const data = await res.json();
                setOrders(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading || !user) {
        return (
            <div className="container py-16 flex justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="container py-16">
            <h1 className="text-4xl font-light tracking-wider mb-12">ORDER HISTORY</h1>

            {orders.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center text-muted-foreground">
                        <p>No orders yet</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <Card key={order.id}>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-lg font-light">Order #{order.id}</CardTitle>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {new Date(order.createdAt).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                            })}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-lg font-medium">${order.total.toFixed(2)}</p>
                                        <p className="text-sm text-muted-foreground capitalize">{order.status}</p>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {order.orderItems.map((item) => (
                                        <div key={item.id} className="flex gap-4">
                                            <div className="relative w-16 h-16 bg-muted rounded">
                                                <Image
                                                    src={item.product.imageUrl}
                                                    alt={item.product.name}
                                                    fill
                                                    className="object-cover rounded"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-medium text-sm">{item.product.name}</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Qty: {item.quantity} × ${item.price.toFixed(2)}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm font-medium">
                                                    ${(item.quantity * item.price).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
