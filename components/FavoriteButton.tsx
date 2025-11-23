'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface FavoriteButtonProps {
    productId: number;
}

export default function FavoriteButton({ productId }: FavoriteButtonProps) {
    const [isFavorite, setIsFavorite] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        // Check if user is authenticated
        fetch('/api/auth/session')
            .then((res) => res.json())
            .then((data) => {
                if (data.user) {
                    setIsAuthenticated(true);
                    checkFavorite();
                }
            });
    }, []);

    const checkFavorite = async () => {
        try {
            const res = await fetch('/api/favorites');
            if (res.ok) {
                const favorites = await res.json();
                const isFav = favorites.some((fav: any) => fav.productId === productId);
                setIsFavorite(isFav);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const toggleFavorite = async () => {
        if (!isAuthenticated) {
            toast.error('Please login to add favorites');
            return;
        }

        setLoading(true);

        try {
            if (isFavorite) {
                // Remove from favorites
                const res = await fetch(`/api/favorites?productId=${productId}`, {
                    method: 'DELETE',
                });

                if (res.ok) {
                    setIsFavorite(false);
                    toast.success('Removed from favorites');
                }
            } else {
                // Add to favorites
                const res = await fetch('/api/favorites', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ productId }),
                });

                if (res.ok) {
                    setIsFavorite(true);
                    toast.success('Added to favorites');
                }
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to update favorites');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Button
            variant="outline"
            size="icon"
            onClick={toggleFavorite}
            disabled={loading}
            className="absolute top-4 right-4 z-10"
        >
            <Heart
                className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`}
            />
        </Button>
    );
}
