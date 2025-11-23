'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function EditProduct({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [productId, setProductId] = useState<string>('');
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
    const [newPreviewUrls, setNewPreviewUrls] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        discount: '',
        stock: '0',
        category: 'glasses',
    });

    useEffect(() => {
        params.then(({ id }) => {
            setProductId(id);
            // Fetch product data
            fetch(`/api/products/${id}`)
                .then(res => res.json())
                .then(product => {
                    setFormData({
                        name: product.name,
                        description: product.description,
                        price: product.price.toString(),
                        discount: product.discount?.toString() || '',
                        stock: product.stock?.toString() || '0',
                        category: product.category,
                    });
                    // Set existing images
                    if (product.images && product.images.length > 0) {
                        setExistingImages(product.images.map((img: any) => img.imageUrl));
                    } else if (product.imageUrl) {
                        setExistingImages([product.imageUrl]);
                    }
                });
        });
    }, [params]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            const newFiles = Array.from(files);
            setNewImageFiles(prev => [...prev, ...newFiles]);

            const newPreviews = newFiles.map(file => URL.createObjectURL(file));
            setNewPreviewUrls(prev => [...prev, ...newPreviews]);
        }
    };

    const removeExistingImage = (index: number) => {
        setExistingImages(prev => prev.filter((_, i) => i !== index));
    };

    const removeNewImage = (index: number) => {
        setNewImageFiles(prev => prev.filter((_, i) => i !== index));
        setNewPreviewUrls(prev => {
            const newPreviews = [...prev];
            URL.revokeObjectURL(newPreviews[index]);
            return newPreviews.filter((_, i) => i !== index);
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const imageUrls = [...existingImages];

            // Upload new images
            for (const file of newImageFiles) {
                const uploadData = new FormData();
                uploadData.append('file', file);

                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    body: uploadData,
                });

                if (!uploadRes.ok) throw new Error('Upload failed');
                const { url } = await uploadRes.json();
                imageUrls.push(url);
            }

            if (imageUrls.length === 0) throw new Error('At least one image is required');

            // Update Product
            const productRes = await fetch(`/api/products/${productId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    description: formData.description,
                    price: parseFloat(formData.price),
                    discount: formData.discount ? parseFloat(formData.discount) : null,
                    stock: parseInt(formData.stock),
                    category: formData.category,
                    imageUrls, // Send all image URLs
                }),
            });

            if (!productRes.ok) throw new Error('Failed to update product');

            router.push('/admin/dashboard');
            router.refresh();
        } catch (error) {
            console.error(error);
            alert('Error updating product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-16 max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl font-light tracking-wider">EDIT PRODUCT</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Image Upload */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Product Images</label>
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleImageChange}
                                className="w-full px-3 py-2 border border-input rounded-md"
                            />

                            {/* Existing Images */}
                            {existingImages.length > 0 && (
                                <div className="mt-4">
                                    <p className="text-xs text-muted-foreground mb-2">Existing Images</p>
                                    <div className="grid grid-cols-3 gap-4">
                                        {existingImages.map((url, index) => (
                                            <div key={`existing-${index}`} className="relative aspect-square bg-muted rounded-md overflow-hidden group">
                                                <Image
                                                    src={url}
                                                    alt={`Existing ${index + 1}`}
                                                    fill
                                                    className="object-cover"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeExistingImage(index)}
                                                    className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* New Images */}
                            {newPreviewUrls.length > 0 && (
                                <div className="mt-4">
                                    <p className="text-xs text-muted-foreground mb-2">New Images</p>
                                    <div className="grid grid-cols-3 gap-4">
                                        {newPreviewUrls.map((url, index) => (
                                            <div key={`new-${index}`} className="relative aspect-square bg-muted rounded-md overflow-hidden group">
                                                <Image
                                                    src={url}
                                                    alt={`New ${index + 1}`}
                                                    fill
                                                    className="object-cover"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeNewImage(index)}
                                                    className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Name */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Name</label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 border border-input rounded-md"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Description</label>
                            <textarea
                                className="w-full px-3 py-2 border border-input rounded-md"
                                rows={4}
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                required
                            />
                        </div>

                        {/* Price & Discount */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Price ($)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className="w-full px-3 py-2 border border-input rounded-md"
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Discount (%)</label>
                                <input
                                    type="number"
                                    step="1"
                                    min="0"
                                    max="100"
                                    className="w-full px-3 py-2 border border-input rounded-md"
                                    value={formData.discount}
                                    onChange={e => setFormData({ ...formData, discount: e.target.value })}
                                    placeholder="Optional"
                                />
                            </div>
                        </div>

                        {/* Stock & Category */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Stock</label>
                                <input
                                    type="number"
                                    min="0"
                                    className="w-full px-3 py-2 border border-input rounded-md"
                                    value={formData.stock}
                                    onChange={e => setFormData({ ...formData, stock: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Category</label>
                                <select
                                    className="w-full px-3 py-2 border border-input rounded-md"
                                    value={formData.category}
                                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option value="glasses">Glasses</option>
                                    <option value="accessories">Accessories</option>
                                </select>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router.back()}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="flex-1"
                                disabled={loading}
                            >
                                {loading ? 'Updating...' : 'Update Product'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
