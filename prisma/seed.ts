import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    // Clear existing products
    await prisma.product.deleteMany({})

    const products = [
        {
            name: 'The Aviator 1978',
            description: 'Authentic gold-rimmed aviators from the late 70s. Features original gradient lenses and mother-of-pearl nose pads. A true collector\'s piece.',
            price: 450.00,
            category: 'glasses',
            imageUrl: '/uploads/p1.png',
        },
        {
            name: 'Tortoise Oversized',
            description: 'Dramatic oversized frames in classic tortoise shell. These statement pieces define the bold aesthetic of 1980s Italian fashion.',
            price: 380.00,
            category: 'glasses',
            imageUrl: '/uploads/p2.png',
        },
        {
            name: 'Minimalist Silver',
            description: 'Ultra-lightweight rimless design from the 90s. Surgical grade stainless steel with subtle engraving on the temples.',
            price: 320.00,
            category: 'glasses',
            imageUrl: '/uploads/p3.png',
        },
        {
            name: 'Velvet Case',
            description: 'Luxurious black velvet protective case with gold embroidery. Fits all standard and oversized frames.',
            price: 85.00,
            category: 'accessories',
            imageUrl: '/uploads/p3.png', // Reusing for now as placeholder
        },
    ]

    for (const product of products) {
        await prisma.product.create({
            data: product,
        })
    }

    console.log('Seed data inserted')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
