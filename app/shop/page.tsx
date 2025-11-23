import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import FavoriteButton from '@/components/FavoriteButton';

async function getProducts(category?: string) {
    const where = category ? { category } : {};
    return await prisma.product.findMany({
        where,
        orderBy: { createdAt: 'desc' },
    });
}

export default async function Shop({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>;
}) {
    const { category } = await searchParams;
    const products = await getProducts(category);

    return (
        <div className="container py-16">
            {/* Header */}
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] mb-6">
                    {category ? category.toUpperCase() : 'COLLECTION'}
                </h1>
                <p className="text-sm text-muted-foreground tracking-wider max-w-2xl mx-auto mb-12">
                    Discover our curated selection of premium vintage eyewear
                </p>

                {/* Category Filter */}
                <div className="flex justify-center gap-6 text-sm">
                    <Link
                        href="/shop"
                        className={`pb-2 border-b-2 transition-colors tracking-wider ${!category
                                ? 'border-foreground text-foreground'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        ALL
                    </Link>
                    <Link
                        href="/shop?category=glasses"
                        className={`pb-2 border-b-2 transition-colors tracking-wider ${category === 'glasses'
                                ? 'border-foreground text-foreground'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        GLASSES
                    </Link>
                    <Link
                        href="/shop?category=accessories"
                        className={`pb-2 border-b-2 transition-colors tracking-wider ${category === 'accessories'
                                ? 'border-foreground text-foreground'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        ACCESSORIES
                    </Link>
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product: any) => {
                    const hasDiscount = product.discount && product.discount > 0;
                    const discountedPrice = hasDiscount
                        ? product.price * (1 - product.discount / 100)
                        : product.price;

                    return (
                        <Card key={product.id} className="border-0 shadow-none overflow-hidden group relative">
                            <FavoriteButton productId={product.id} />
                            <Link href={`/product/${product.id}`}>
                                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <CardContent className="p-6 text-center">
                                    <h3 className="text-lg font-light tracking-wider mb-2">{product.name}</h3>
                                    <p className="text-sm text-muted-foreground uppercase tracking-wider mb-3">
                                        {product.category}
                                    </p>
                                    <div className="flex items-center justify-center gap-2">
                                        {hasDiscount ? (
                                            <>
                                                <span className="text-xl font-medium">${discountedPrice.toFixed(2)}</span>
                                                <span className="text-sm text-muted-foreground line-through">
                                                    ${product.price.toFixed(2)}
                                                </span>
                                                <span className="text-xs text-destructive font-medium">
                                                    -{product.discount}%
                                                </span>
                                            </>
                                        ) : (
                                            <span className="text-xl font-medium">${product.price.toFixed(2)}</span>
                                        )}
                                    </div>
                                </CardContent>
                            </Link>
                        </Card>
                    );
                })}
            </div>

            {products.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                    <p>No products found in this category.</p>
                </div>
            )}
        </div>
    );
}
