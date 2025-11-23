const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function updateStock() {
    try {
        // Update all products with stock = 0 to stock = 10
        const result = await prisma.product.updateMany({
            where: { stock: 0 },
            data: { stock: 10 },
        });

        console.log(`✅ Updated ${result.count} products with stock = 10`);
    } catch (error) {
        console.error('Error updating stock:', error);
    } finally {
        await prisma.$disconnect();
    }
}

updateStock();
