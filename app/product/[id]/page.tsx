import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Truck, RotateCcw } from 'lucide-react';
import AddToCartButton from '@/components/AddToCartButton';
import ProductGallery from '@/components/ProductGallery';

async function getProduct(id: number) {
    return await prisma.product.findUnique({
        where: { id },
        include: { images: { orderBy: { order: 'asc' } } },
    });
}

export default async function ProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = await getProduct(parseInt(id));

    if (!product) {
        notFound();
    }

    const hasDiscount = product.discount && product.discount > 0;
    const discountedPrice = hasDiscount
        ? product.price * (1 - (product.discount! / 100))
        : product.price;

    return (
        <div className="container py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <ProductGallery
                    mainImage={product.imageUrl}
                    productName={product.name}
                    images={product.images}
                />

                {/* Details */}
                <div className="flex flex-col justify-center space-y-8">
                    <div className="space-y-4">
                        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                            {product.category}
                        </p>
                        <h1 className="text-4xl md:text-5xl font-light tracking-wide">
                            {product.name}
                        </h1>
                        <div className="flex items-baseline gap-3">
                            {hasDiscount ? (
                                <>
                                    <p className="text-3xl font-medium">
                                        ${discountedPrice.toFixed(2)}
                                    </p>
                                    <p className="text-xl text-muted-foreground line-through">
                                        ${product.price.toFixed(2)}
                                    </p>
                                    <span className="text-sm font-medium text-destructive">
                                        -{product.discount}%
                                    </span>
                                </>
                            ) : (
                                <p className="text-3xl font-medium">
                                    ${product.price.toFixed(2)}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="prose prose-sm max-w-none">
                        <p className="text-muted-foreground leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    {/* Stock Status */}
                    <div className="flex items-center gap-2">
                        {product.stock > 0 ? (
                            <>
                                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                <p className="text-sm text-muted-foreground">
                                    {product.stock} in stock
                                </p>
                            </>
                        ) : (
                            <>
                                <div className="h-2 w-2 rounded-full bg-red-500"></div>
                                <p className="text-sm text-destructive">Out of stock</p>
                            </>
                        )}
                    </div>

                    <AddToCartButton
                        product={{
                            id: product.id,
                            name: product.name,
                            price: discountedPrice,
                            imageUrl: product.imageUrl,
                        }}
                        stock={product.stock}
                    />

                    <div className="space-y-4 pt-8 border-t">
                        <div className="flex items-start gap-4">
                            <Truck className="h-5 w-5 text-muted-foreground mt-1" />
                            <div>
                                <p className="text-sm font-medium">Free Shipping</p>
                                <p className="text-xs text-muted-foreground">Complimentary shipping on all orders</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
