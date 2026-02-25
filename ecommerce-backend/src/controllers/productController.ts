import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middlewares/authMiddleware';

const prisma = new PrismaClient();

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await prisma.product.findMany();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error });
    }
};

export const createProduct = async (req: AuthRequest, res: Response) => {
    try {
        const { name, description, price, stock, imageUrl, categoryId } = req.body;

        // AuthRequest guarantees req.user exists because it will be protected by authenticate middleware
        const sellerId = req.user!.id;

        const newProduct = await prisma.product.create({
            data: {
                name,
                description,
                price,
                stock,
                imageUrl,
                categoryId,
                sellerId
            }
        });

        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error });
    }
};

export const updateProduct = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const sellerId = req.user!.id;
        const role = req.user!.role;

        // Check ownership or if ADMIN
        const product = await prisma.product.findUnique({ where: { id } });
        if (!product) return res.status(404).json({ message: 'Product not found' });

        if (product.sellerId !== sellerId && role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied: You do not own this product' });
        }

        const updated = await prisma.product.update({
            where: { id },
            data: req.body
        });

        res.json(updated);

    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error });
    }
}

export const deleteProduct = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const sellerId = req.user!.id;
        const role = req.user!.role;

        // Check ownership or if ADMIN
        const product = await prisma.product.findUnique({ where: { id } });
        if (!product) return res.status(404).json({ message: 'Product not found' });

        if (product.sellerId !== sellerId && role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied: You do not own this product' });
        }

        await prisma.product.delete({ where: { id } });

        res.json({ message: "Product deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error });
    }
}
