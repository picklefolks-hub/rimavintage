'use client';

import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';
import { useState } from 'react';

interface AddToCartButtonProps {
    product: {
        id: number;
        name: string;
        price: number;
        imageUrl: string;
    };
    stock: number;
}

export default function AddToCartButton({ product, stock }: AddToCartButtonProps) {
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        if (stock <= 0) {
            return;
        }
        addItem(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    if (stock <= 0) {
        return (
            <Button size="lg" className="w-full" disabled>
                OUT OF STOCK
            </Button>
        );
    }

    return (
        <Button size="lg" className="w-full" onClick={handleAddToCart}>
            <ShoppingBag className="mr-2 h-5 w-5" />
            {added ? 'ADDED TO BAG' : 'ADD TO BAG'}
        </Button>
    );
}
