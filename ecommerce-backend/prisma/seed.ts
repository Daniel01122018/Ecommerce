import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding data...');

    // Create an ADMIN user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@ecommerce.com' },
        update: {},
        create: {
            email: 'admin@ecommerce.com',
            name: 'Admin User',
            password_hash: adminPassword,
            role: Role.ADMIN,
        },
    });
    console.log('Admin created:', admin.email);

    // Create a SELLER user
    const sellerPassword = await bcrypt.hash('seller123', 10);
    const seller = await prisma.user.upsert({
        where: { email: 'seller@ecommerce.com' },
        update: {},
        create: {
            email: 'seller@ecommerce.com',
            name: 'Seller User',
            password_hash: sellerPassword,
            role: Role.SELLER,
        },
    });
    console.log('Seller created:', seller.email);

    // Create some dummy products for the seller
    const product1 = await prisma.product.create({
        data: {
            name: 'Classic White Sneakers',
            description: 'Comfortable and stylish everyday sneakers.',
            price: 89.99,
            stock: 50,
            imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800',
            sellerId: seller.id,
        }
    });

    const product2 = await prisma.product.create({
        data: {
            name: 'Luxury Mechanical Watch',
            description: 'Elegant timepiece with automatic movement.',
            price: 299.99,
            stock: 10,
            imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
            sellerId: seller.id,
        }
    });

    console.log('Created products:', product1.name, ',', product2.name);
    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
