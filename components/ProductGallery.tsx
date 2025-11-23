'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductImage {
    id: number;
    imageUrl: string;
    order: number;
}

interface ProductGalleryProps {
    mainImage: string;
    productName: string;
    images: ProductImage[];
}

export default function ProductGallery({ mainImage, productName, images }: ProductGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(mainImage);

    return (
        <div className="space-y-4">
            <div className="relative aspect-[4/5] bg-muted overflow-hidden">
                <Image
                    src={selectedImage}
                    alt={productName}
                    fill
                    className="object-cover"
                />
            </div>
            {images.length > 0 && (
                <div className="grid grid-cols-4 gap-4">

                    {images.map((img) => (
                        <button
                            key={img.id}
                            onClick={() => setSelectedImage(img.imageUrl)}
                            className={`relative aspect-square bg-muted overflow-hidden border-2 transition-colors ${selectedImage === img.imageUrl ? 'border-foreground' : 'border-transparent'
                                }`}
                        >
                            <Image
                                src={img.imageUrl}
                                alt={`View ${img.order + 1}`}
                                fill
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
