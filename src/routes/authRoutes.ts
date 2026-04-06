import { Router } from 'express';
import { loginUser } from '../services/authService.js';
import { registerUser } from '../services/authService.js';
import jwt from 'jsonwebtoken';
import { env } from '../config.js';

const router = Router();

// 1. Signup [cite: 57]
router.post('/signup', async (req, res, next) => {
    try {
        const { email, password, role } = req.body;

        // Rule: Admin cannot be self-assigned [cite: 60]
        if (role === 'admin') {
            return res.status(400).json({
                error: { code: "FORBIDDEN_ROLE", message: "Cannot signup as admin" }
            });
        }

        const user = await registerUser(email, password, role);
        res.status(201).json(user);
    } catch (error) {
        next(error);
    }
});

router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body; // [cite: 63]
        const user = await loginUser(email, password);

        if (!user) {
            return res.status(401).json({
                error: { code: "UNAUTHENTICATED", message: "Invalid credentials" }
            });
        }

        // Generate JWT including userId and role [cite: 68]
        const token = jwt.sign(
            { userId: user.id, role: user.role },
            env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        // Return exactly what the assessment asks for [cite: 65]
        res.json({
            token,
            user: { id: user.id, role: user.role }
        });
    } catch (error) {
        next(error);
    }
});

export default router;