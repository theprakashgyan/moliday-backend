import { Router } from 'express';
import { requireAuth, AuthRequest } from '../middlewares/authMiddleware.js';
import { createBooking } from '../services/bookingService.js';
import { validate } from '../middlewares/validate.js';
import { bookingSchema } from '../validators/schemas.js';

const router = Router();

// POST /experiences/:id/book [cite: 104]
router.post('/:id/book', requireAuth, validate(bookingSchema), async (req: AuthRequest, res, next) => {
    try {
        const booking = await createBooking(req.params.id, req.user!.userId, req.body.seats);
        res.status(201).json(booking);
    } catch (error) {
        next(error);
    }
});

export default router;