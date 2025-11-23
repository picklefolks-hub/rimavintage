import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET single product
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const product = await prisma.product.findUnique({
        where: { id: parseInt(id) },
        include: {
            images: {
                orderBy: {
                    order: 'asc',
                },
            },
        },
    });

    if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(product);
}

// PUT (update) product
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const body = await request.json();

    const product = await prisma.product.update({
        where: { id: parseInt(id) },
        data: {
            name: body.name,
            description: body.description,
            price: body.price,
            discount: body.discount,
            stock: body.stock,
            category: body.category,
            imageUrl: body.imageUrls && body.imageUrls.length > 0 ? body.imageUrls[0] : body.imageUrl,
            images: {
                deleteMany: {},
                create: body.imageUrls?.map((url: string, index: number) => ({
                    imageUrl: url,
                    order: index,
                })),
            },
        },
    });

    return NextResponse.json(product);
}

// DELETE product
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    await prisma.product.delete({
        where: { id: parseInt(id) },
    });

    return NextResponse.json({ success: true });
}
