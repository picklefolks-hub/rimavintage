import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const products = await prisma.product.findMany({
            orderBy: { createdAt: 'desc' },
        })
        return NextResponse.json(products)
    } catch (error) {
        return NextResponse.json({ error: 'Error fetching products' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, description, price, category, imageUrls } = body

        // First image is the main image
        const mainImageUrl = imageUrls[0]

        const product = await prisma.product.create({
            data: {
                name,
                description,
                price: parseFloat(price),
                category,
                imageUrl: mainImageUrl,
                images: {
                    create: imageUrls.map((url: string, index: number) => ({
                        imageUrl: url,
                        order: index,
                    })),
                },
            },
        })

        return NextResponse.json(product)
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Error creating product' }, { status: 500 })
    }
}
