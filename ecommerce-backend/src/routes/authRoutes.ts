import { Router } from 'express';
import { login, register } from '../controllers/authController';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.post('/register', register as any);
router.post('/login', login as any);

// Example protected route for verifying token
router.get('/me', authenticate, (req, res) => {
    // @ts-ignore
    res.json({ user: req.user });
});

export default router;
