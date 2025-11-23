'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface OrderStatusSelectorProps {
    orderId: number;
    currentStatus: string;
}

export default function OrderStatusSelector({ orderId, currentStatus }: OrderStatusSelectorProps) {
    const router = useRouter();
    const [updating, setUpdating] = useState(false);

    const updateOrderStatus = async (newStatus: string) => {
        setUpdating(true);
        try {
            const res = await fetch(`/api/orders/${orderId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });

            if (res.ok) {
                router.refresh(); // Refresh server component data
            } else {
                alert('Failed to update order status');
            }
        } catch (error) {
            console.error(error);
            alert('Failed to update order status');
        } finally {
            setUpdating(false);
        }
    };

    return (
        <select
            value={currentStatus}
            onChange={(e) => updateOrderStatus(e.target.value)}
            disabled={updating}
            className="mt-2 px-3 py-1 border border-input rounded-md text-sm capitalize disabled:opacity-50"
        >
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
        </select>
    );
}
