'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface Favorite {
    id: number;
    productId: number;
    product: {
        id: number;
        name: string;
        price: number;
        discount: number | null;
        imageUrl: string;
        category: string;
    };
}

export default function FavoritesPage() {
    const router = useRouter();
    const [favorites, setFavorites] = useState<Favorite[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check authentication
        fetch('/api/auth/session')
            .then((res) => res.json())
            .then((data) => {
                if (!data.user) {
                    router.push('/login');
                } else {
                    fetchFavorites();
                }
            });
    }, [router]);

    const fetchFavorites = async () => {
        try {
            const res = await fetch('/api/favorites');
            if (res.ok) {
                const data = await res.json();
                setFavorites(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const removeFavorite = async (productId: number) => {
        try {
            const res = await fetch(`/api/favorites?productId=${productId}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                setFavorites(favorites.filter((fav) => fav.productId !== productId));
                toast.success('Removed from favorites');
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to remove favorite');
        }
    };

    if (loading) {
        return (
            <div className="container py-16 flex justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="container py-16">
            <h1 className="text-4xl font-light tracking-wider mb-12">MY FAVORITES</h1>

            {favorites.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center text-muted-foreground">
                        <p>No favorites yet</p>
                        <Link href="/shop" className="text-foreground hover:underline mt-4 inline-block">
                            Start Shopping
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {favorites.map((favorite) => {
                        const hasDiscount = favorite.product.discount && favorite.product.discount > 0;
                        const discountedPrice = hasDiscount
                            ? favorite.product.price * (1 - favorite.product.discount! / 100)
                            : favorite.product.price;

                        return (
                            <Card key={favorite.id} className="group relative overflow-hidden">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="absolute top-2 right-2 z-10"
                                    onClick={() => removeFavorite(favorite.productId)}
                                >
                                    <X className="h-4 w-4" />
                                </Button>

                                <Link href={`/product/${favorite.product.id}`}>
                                    <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                                        <Image
                                            src={favorite.product.imageUrl}
                                            alt={favorite.product.name}
                                            fill
                                            className="object-cover transition-transform group-hover:scale-105"
                                        />
                                    </div>
                                    <CardContent className="p-4">
                                        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                                            {favorite.product.category}
                                        </p>
                                        <h3 className="font-light text-lg mb-2">{favorite.product.name}</h3>
                                        <div className="flex items-baseline gap-2">
                                            {hasDiscount ? (
                                                <>
                                                    <p className="font-medium">${discountedPrice.toFixed(2)}</p>
                                                    <p className="text-sm text-muted-foreground line-through">
                                                        ${favorite.product.price.toFixed(2)}
                                                    </p>
                                                    <span className="text-xs text-destructive">
                                                        -{favorite.product.discount}%
                                                    </span>
                                                </>
                                            ) : (
                                                <p className="font-medium">${favorite.product.price.toFixed(2)}</p>
                                            )}
                                        </div>
                                    </CardContent>
                                </Link>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
