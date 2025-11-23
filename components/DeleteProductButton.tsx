'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

interface DeleteProductButtonProps {
    productId: number;
}

export default function DeleteProductButton({ productId }: DeleteProductButtonProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this product?')) {
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`/api/products/${productId}`, {
                method: 'DELETE',
            });

            if (!res.ok) throw new Error('Failed to delete');

            router.refresh();
        } catch (error) {
            console.error(error);
            alert('Error deleting product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={loading}
        >
            <Trash2 className="h-4 w-4 mr-1" />
            {loading ? 'Deleting...' : 'Delete'}
        </Button>
    );
}
