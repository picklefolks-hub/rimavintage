'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface OrderTimelineProps {
    order: {
        createdAt: Date;
        status: string;
        shippingStatus?: string | null;
        shippedAt?: Date | null;
        deliveredAt?: Date | null;
    };
}

export default function OrderTimeline({ order }: OrderTimelineProps) {
    const events = [
        {
            title: 'Sipariş Alındı',
            date: order.createdAt,
            completed: true,
        },
        {
            title: 'Hazırlanıyor',
            date: order.shippingStatus === 'preparing' ? new Date() : null,
            completed: order.shippingStatus !== null,
        },
        {
            title: 'Kargoya Verildi',
            date: order.shippedAt,
            completed: order.shippedAt !== null,
        },
        {
            title: 'Teslim Edildi',
            date: order.deliveredAt,
            completed: order.deliveredAt !== null,
        },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Sipariş Geçmişi</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {events.map((event, index) => (
                        <div key={index} className="flex gap-4">
                            <div className="flex flex-col items-center">
                                <div
                                    className={`w-4 h-4 rounded-full border-2 ${event.completed
                                            ? 'bg-primary border-primary'
                                            : 'bg-background border-muted-foreground'
                                        }`}
                                />
                                {index < events.length - 1 && (
                                    <div
                                        className={`w-0.5 h-12 ${event.completed ? 'bg-primary' : 'bg-muted'
                                            }`}
                                    />
                                )}
                            </div>
                            <div className="flex-1 pb-8">
                                <p
                                    className={`font-medium ${event.completed ? 'text-foreground' : 'text-muted-foreground'
                                        }`}
                                >
                                    {event.title}
                                </p>
                                {event.date && (
                                    <p className="text-sm text-muted-foreground">
                                        {new Date(event.date).toLocaleDateString('tr-TR', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
