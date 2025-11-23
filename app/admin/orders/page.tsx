'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import OrderStatusSelector from '@/components/OrderStatusSelector';
import ShippingInfoForm from '@/components/ShippingInfoForm';
import OrderFilters from '@/components/admin/OrderFilters';
import { ArrowLeft, ChevronDown, ChevronUp, Package } from 'lucide-react';

interface Order {
    id: number;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: string;
    city: string;
    postalCode: string;
    country: string;
    total: number;
    status: string;
    shippingCarrier?: string | null;
    trackingNumber?: string | null;
    shippingStatus?: string | null;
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

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrders, setExpandedOrders] = useState<Set<number>>(new Set());

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await fetch('/api/orders/all');
            if (response.ok) {
                const data = await response.json();
                setOrders(data);
                setFilteredOrders(data);
            }
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (filters: { search: string; status: string; shippingStatus: string }) => {
        let filtered = [...orders];

        // Search filter
        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filtered = filtered.filter(
                (order) =>
                    order.id.toString().includes(searchLower) ||
                    order.customerName.toLowerCase().includes(searchLower) ||
                    order.customerEmail.toLowerCase().includes(searchLower)
            );
        }

        // Status filter
        if (filters.status !== 'all') {
            filtered = filtered.filter((order) => order.status === filters.status);
        }

        // Shipping status filter
        if (filters.shippingStatus !== 'all') {
            filtered = filtered.filter((order) => order.shippingStatus === filters.shippingStatus);
        }

        setFilteredOrders(filtered);
    };

    const toggleOrderExpansion = (orderId: number) => {
        const newExpanded = new Set(expandedOrders);
        if (newExpanded.has(orderId)) {
            newExpanded.delete(orderId);
        } else {
            newExpanded.add(orderId);
        }
        setExpandedOrders(newExpanded);
    };

    if (loading) {
        return (
            <div className="container py-16">
                <div className="flex justify-center items-center h-64">
                    <p className="text-muted-foreground">Loading orders...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-16">
            <div className="flex justify-between items-center mb-12">
                <div>
                    <Button variant="ghost" size="sm" asChild className="mb-2">
                        <Link href="/admin/dashboard">
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Dashboard
                        </Link>
                    </Button>
                    <h1 className="text-4xl font-light tracking-wider">ORDERS MANAGEMENT</h1>
                </div>
            </div>

            {/* Filters */}
            <OrderFilters onFilterChange={handleFilterChange} />

            {/* Results count */}
            <p className="text-sm text-muted-foreground mb-4">
                Showing {filteredOrders.length} of {orders.length} orders
            </p>

            {filteredOrders.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center text-muted-foreground">
                        <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No orders found</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-6">
                    {filteredOrders.map((order) => {
                        const isExpanded = expandedOrders.has(order.id);

                        return (
                            <Card key={order.id}>
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <CardTitle className="text-lg font-light">Order #{order.id}</CardTitle>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                {new Date(order.createdAt).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })}
                                            </p>
                                        </div>
                                        <div className="text-right flex items-center gap-4">
                                            <div>
                                                <p className="text-lg font-medium">${order.total.toFixed(2)}</p>
                                                <OrderStatusSelector orderId={order.id} currentStatus={order.status} />
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => toggleOrderExpansion(order.id)}
                                            >
                                                {isExpanded ? (
                                                    <ChevronUp className="h-4 w-4" />
                                                ) : (
                                                    <ChevronDown className="h-4 w-4" />
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                </CardHeader>

                                {isExpanded && (
                                    <CardContent>
                                        {/* Customer Info */}
                                        <div className="mb-4 p-4 bg-muted rounded-md">
                                            <h3 className="font-medium text-sm mb-2">Customer Information</h3>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>
                                                    <span className="text-muted-foreground">Name:</span> {order.customerName}
                                                </div>
                                                <div>
                                                    <span className="text-muted-foreground">Email:</span> {order.customerEmail}
                                                </div>
                                                <div>
                                                    <span className="text-muted-foreground">Phone:</span> {order.customerPhone}
                                                </div>
                                                <div>
                                                    <span className="text-muted-foreground">Address:</span> {order.shippingAddress}, {order.city}, {order.postalCode}, {order.country}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Order Items */}
                                        <h3 className="font-medium text-sm mb-3">Order Items</h3>
                                        <div className="space-y-3 mb-6">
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

                                        {/* Shipping Info */}
                                        <ShippingInfoForm
                                            orderId={order.id}
                                            currentShipping={{
                                                carrier: order.shippingCarrier,
                                                trackingNumber: order.trackingNumber,
                                                shippingStatus: order.shippingStatus,
                                            }}
                                            onSave={fetchOrders}
                                        />
                                    </CardContent>
                                )}
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

