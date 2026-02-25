import { Router } from 'express';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../controllers/productController';
import { authenticate, authorizeRole } from '../middlewares/authMiddleware';

const router = Router();

// Public route
router.get('/', getProducts as any);

// Protected routes for SELLER and ADMIN
router.post('/', authenticate, authorizeRole('ADMIN', 'SELLER'), createProduct as any);
router.put('/:id', authenticate, authorizeRole('ADMIN', 'SELLER'), updateProduct as any);
router.delete('/:id', authenticate, authorizeRole('ADMIN', 'SELLER'), deleteProduct as any);

export default router;
