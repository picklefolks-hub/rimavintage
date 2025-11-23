'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import StatsCard from '@/components/admin/StatsCard';
import RecentOrders from '@/components/admin/RecentOrders';
import LowStockAlerts from '@/components/admin/LowStockAlerts';
import {
    DollarSign,
    ShoppingCart,
    Package,
    AlertTriangle,
    TrendingUp,
    ArrowRight
} from 'lucide-react';

interface AnalyticsData {
    stats: {
        totalRevenue: number;
        monthlyRevenue: number;
        totalOrders: number;
        monthlyOrders: number;
        totalProducts: number;
        lowStockCount: number;
    };
    recentOrders: any[];
    topProducts: any[];
    lowStockProducts: any[];
}

export default function AdminDashboard() {
    const [data, setData] = useState<AnalyticsData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAnalytics() {
            try {
                const response = await fetch('/api/admin/analytics');
                if (response.ok) {
                    const analyticsData = await response.json();
                    setData(analyticsData);
                }
            } catch (error) {
                console.error('Failed to fetch analytics:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchAnalytics();
    }, []);

    if (loading) {
        return (
            <div className="container py-16">
                <div className="flex justify-center items-center h-64">
                    <p className="text-muted-foreground">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="container py-16">
                <div className="flex justify-center items-center h-64">
                    <p className="text-muted-foreground">Failed to load dashboard data</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-16">
            {/* Header */}
            <div className="flex justify-between items-center mb-12">
                <h1 className="text-4xl font-light tracking-wider">ADMIN DASHBOARD</h1>
                <div className="flex gap-4">
                    <Button variant="outline" asChild>
                        <Link href="/admin/products">
                            <Package className="h-4 w-4 mr-2" />
                            Manage Products
                        </Link>
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href="/admin/orders">
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            View Orders
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href="/admin/products/new">Add New Product</Link>
                    </Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
                <StatsCard
                    title="Total Revenue"
                    value={`$${data.stats.totalRevenue.toFixed(2)}`}
                    subtitle="All-time earnings"
                    icon={DollarSign}
                />
                <StatsCard
                    title="Monthly Revenue"
                    value={`$${data.stats.monthlyRevenue.toFixed(2)}`}
                    subtitle="Current month"
                    icon={TrendingUp}
                />
                <StatsCard
                    title="Total Orders"
                    value={data.stats.totalOrders}
                    subtitle={`${data.stats.monthlyOrders} this month`}
                    icon={ShoppingCart}
                />
                <StatsCard
                    title="Total Products"
                    value={data.stats.totalProducts}
                    subtitle="Active inventory"
                    icon={Package}
                />
                <StatsCard
                    title="Low Stock Alerts"
                    value={data.stats.lowStockCount}
                    subtitle="Products need restocking"
                    icon={AlertTriangle}
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-6 lg:grid-cols-2 mb-8">
                {/* Recent Orders */}
                <RecentOrders orders={data.recentOrders} />

                {/* Low Stock Alerts */}
                <LowStockAlerts products={data.lowStockProducts} />
            </div>

            {/* Top Products */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg font-light">Top Selling Products</CardTitle>
                    <Button variant="ghost" size="sm" asChild>
                        <Link href="/admin/products">
                            View All
                            <ArrowRight className="h-4 w-4 ml-2" />
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    {data.topProducts.length === 0 ? (
                        <p className="text-sm text-muted-foreground text-center py-4">
                            No sales data yet
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {data.topProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="flex items-center gap-4 p-3 rounded-lg border"
                                >
                                    <div className="relative w-16 h-16 flex-shrink-0">
                                        <Image
                                            src={product.imageUrl}
                                            alt={product.name}
                                            fill
                                            className="object-cover rounded"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">
                                            {product.name}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {product.unitsSold} units sold
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium">
                                            ${product.revenue.toFixed(2)}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            revenue
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
