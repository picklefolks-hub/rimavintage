import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';

async function verifyAdmin() {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('session');

    if (!sessionCookie) {
        return false;
    }

    const secret = new TextEncoder().encode(
        process.env.JWT_SECRET || 'your-secret-key-change-in-production'
    );

    try {
        const { payload } = await jwtVerify(sessionCookie.value, secret);
        return payload.email === 'admin@rimavintage.com';
    } catch (e) {
        return false;
    }
}

export async function GET() {
    const isAdmin = await verifyAdmin();

    if (!isAdmin) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        // Get current date info
        const now = new Date();
        const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        // Total revenue (all completed orders)
        const totalRevenueResult = await prisma.order.aggregate({
            _sum: {
                total: true,
            },
            where: {
                status: {
                    in: ['delivered', 'shipped', 'processing']
                }
            }
        });

        // Monthly revenue
        const monthlyRevenueResult = await prisma.order.aggregate({
            _sum: {
                total: true,
            },
            where: {
                status: {
                    in: ['delivered', 'shipped', 'processing']
                },
                createdAt: {
                    gte: firstDayOfMonth
                }
            }
        });

        // Total orders count
        const totalOrders = await prisma.order.count();

        // Monthly orders count
        const monthlyOrders = await prisma.order.count({
            where: {
                createdAt: {
                    gte: firstDayOfMonth
                }
            }
        });

        // Total products count
        const totalProducts = await prisma.product.count();

        // Low stock alerts (stock <= 5)
        const lowStockCount = await prisma.product.count({
            where: {
                stock: {
                    lte: 5
                }
            }
        });

        // Recent orders (last 5)
        const recentOrders = await prisma.order.findMany({
            take: 5,
            orderBy: {
                createdAt: 'desc'
            },
            select: {
                id: true,
                customerName: true,
                customerEmail: true,
                total: true,
                status: true,
                createdAt: true,
            }
        });

        // Top selling products (by quantity sold)
        const topProducts = await prisma.orderItem.groupBy({
            by: ['productId'],
            _sum: {
                quantity: true,
            },
            _count: {
                id: true,
            },
            orderBy: {
                _sum: {
                    quantity: 'desc'
                }
            },
            take: 5
        });

        // Get product details for top products
        const topProductsWithDetails = await Promise.all(
            topProducts.map(async (item) => {
                const product = await prisma.product.findUnique({
                    where: { id: item.productId },
                    select: {
                        id: true,
                        name: true,
                        imageUrl: true,
                        price: true,
                    }
                });

                // Calculate revenue for this product
                const revenueResult = await prisma.orderItem.aggregate({
                    where: {
                        productId: item.productId
                    },
                    _sum: {
                        price: true,
                        quantity: true,
                    }
                });

                return {
                    ...product,
                    unitsSold: item._sum.quantity || 0,
                    revenue: (revenueResult._sum.price || 0) * (revenueResult._sum.quantity || 0),
                };
            })
        );

        // Low stock products
        const lowStockProducts = await prisma.product.findMany({
            where: {
                stock: {
                    lte: 5
                }
            },
            orderBy: {
                stock: 'asc'
            },
            take: 10,
            select: {
                id: true,
                name: true,
                imageUrl: true,
                stock: true,
            }
        });

        return NextResponse.json({
            stats: {
                totalRevenue: totalRevenueResult._sum.total || 0,
                monthlyRevenue: monthlyRevenueResult._sum.total || 0,
                totalOrders,
                monthlyOrders,
                totalProducts,
                lowStockCount,
            },
            recentOrders,
            topProducts: topProductsWithDetails,
            lowStockProducts,
        });
    } catch (error) {
        console.error('Analytics error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch analytics' },
            { status: 500 }
        );
    }
}
