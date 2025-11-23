import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Pencil, ArrowLeft } from 'lucide-react';
import DeleteProductButton from '@/components/DeleteProductButton';

async function getProducts() {
    return await prisma.product.findMany({
        orderBy: { createdAt: 'desc' },
    });
}

export default async function ProductsPage() {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('session');

    if (!sessionCookie) {
        redirect('/admin');
    }

    const { jwtVerify } = require('jose');
    const secret = new TextEncoder().encode(
        process.env.JWT_SECRET || 'your-secret-key-change-in-production'
    );

    try {
        const { payload } = await jwtVerify(sessionCookie.value, secret);
        if (payload.email !== 'admin@rimavintage.com') {
            redirect('/');
        }
    } catch (e) {
        redirect('/admin');
    }

    const products = await getProducts();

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
                    <h1 className="text-4xl font-light tracking-wider">PRODUCT MANAGEMENT</h1>
                </div>
                <Button asChild>
                    <Link href="/admin/products/new">Add New Product</Link>
                </Button>
            </div>

            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b bg-muted/50">
                                <th className="p-4 text-left text-sm font-medium">Image</th>
                                <th className="p-4 text-left text-sm font-medium">Name</th>
                                <th className="p-4 text-left text-sm font-medium">Category</th>
                                <th className="p-4 text-left text-sm font-medium">Price</th>
                                <th className="p-4 text-left text-sm font-medium">Discount</th>
                                <th className="p-4 text-left text-sm font-medium">Stock</th>
                                <th className="p-4 text-left text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product: any) => (
                                <tr key={product.id} className="border-b">
                                    <td className="p-4">
                                        <div className="relative w-12 h-12">
                                            <Image
                                                src={product.imageUrl}
                                                alt={product.name}
                                                fill
                                                className="object-cover rounded"
                                            />
                                        </div>
                                    </td>
                                    <td className="p-4">{product.name}</td>
                                    <td className="p-4 capitalize">{product.category}</td>
                                    <td className="p-4">${product.price.toFixed(2)}</td>
                                    <td className="p-4">{product.discount ? `${product.discount}%` : '-'}</td>
                                    <td className="p-4">
                                        <span className={product.stock <= 5 ? 'text-orange-600 font-medium' : ''}>
                                            {product.stock}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" asChild>
                                                <Link href={`/admin/products/edit/${product.id}`}>
                                                    <Pencil className="h-4 w-4 mr-1" />
                                                    Edit
                                                </Link>
                                            </Button>
                                            <Button variant="outline" size="sm" asChild>
                                                <Link href={`/product/${product.id}`}>View</Link>
                                            </Button>
                                            <DeleteProductButton productId={product.id} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {products.length === 0 && (
                        <div className="p-8 text-center text-muted-foreground">No products yet.</div>
                    )}
                </div>
            </Card>
        </div>
    );
}
