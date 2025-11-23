import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

interface Order {
    id: number;
    customerName: string;
    customerEmail: string;
    total: number;
    status: string;
    createdAt: Date;
}

interface RecentOrdersProps {
    orders: Order[];
}

const statusColors: Record<string, string> = {
    pending: 'bg-yellow-500/10 text-yellow-700 hover:bg-yellow-500/20',
    processing: 'bg-blue-500/10 text-blue-700 hover:bg-blue-500/20',
    shipped: 'bg-purple-500/10 text-purple-700 hover:bg-purple-500/20',
    delivered: 'bg-green-500/10 text-green-700 hover:bg-green-500/20',
};

export default function RecentOrders({ orders }: RecentOrdersProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg font-light">Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
                {orders.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                        No orders yet
                    </p>
                ) : (
                    <div className="space-y-3">
                        {orders.map((order) => (
                            <Link
                                key={order.id}
                                href={`/admin/orders`}
                                className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                            >
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">
                                        Order #{order.id}
                                    </p>
                                    <p className="text-xs text-muted-foreground truncate">
                                        {order.customerName}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3 ml-4">
                                    <p className="text-sm font-medium">
                                        ${order.total.toFixed(2)}
                                    </p>
                                    <Badge
                                        variant="secondary"
                                        className={statusColors[order.status] || ''}
                                    >
                                        {order.status}
                                    </Badge>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
