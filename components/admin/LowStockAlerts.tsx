import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { AlertTriangle } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    imageUrl: string;
    stock: number;
}

interface LowStockAlertsProps {
    products: Product[];
}

export default function LowStockAlerts({ products }: LowStockAlertsProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg font-light flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                    Low Stock Alerts
                </CardTitle>
            </CardHeader>
            <CardContent>
                {products.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                        All products are well stocked
                    </p>
                ) : (
                    <div className="space-y-3">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="flex items-center gap-3 p-3 rounded-lg border"
                            >
                                <div className="relative w-12 h-12 flex-shrink-0">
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
                                    <p className={`text-xs ${product.stock === 0 ? 'text-red-600' : 'text-orange-600'}`}>
                                        {product.stock === 0 ? 'Out of stock' : `Only ${product.stock} left`}
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    asChild
                                >
                                    <Link href={`/admin/products/edit/${product.id}`}>
                                        Restock
                                    </Link>
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
