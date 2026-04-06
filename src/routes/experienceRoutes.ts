import { Router, Response, NextFunction } from 'express';
import { requireAuth, requireRole, AuthRequest } from '../middlewares/authMiddleware.js';
import * as expService from '../services/experienceService.js';

const router = Router();

// 1. Create Experience (Host or Admin only) [cite: 72, 75]
router.post('/', requireAuth, requireRole('host', 'admin'), async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        // created_by = logged-in user id [cite: 76]
        const experience = await expService.createExperience(req.body, req.user!.userId);
        res.status(201).json(experience);
    } catch (error) {
        next(error);
    }
});

// 2. Publish Experience (Owner Host OR Admin) [cite: 78, 81, 82, 83]
router.patch('/:id/publish', requireAuth, async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const experience = await expService.getExperienceById(req.params.id);
        if (!experience) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Experience not found" } });

        // Strict Rule: Only owner or admin can publish 
        const isOwner = experience.created_by === req.user!.userId;
        const isAdmin = req.user!.role === 'admin';

        if (!isOwner && !isAdmin) {
            return res.status(403).json({ error: { code: "FORBIDDEN", message: "Not authorized to publish this" } });
        }

        const updated = await expService.updateExperienceStatus(req.params.id, 'published');
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

// 3. Block Experience (Admin only moderation) [cite: 85, 88]
router.patch('/:id/block', requireAuth, requireRole('admin'), async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const updated = await expService.updateExperienceStatus(req.params.id, 'blocked');
        if (!updated) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Experience not found" } });
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

// GET /experiences (Public) [cite: 96]
router.get('/', async (req, res, next) => {
    try {
        const experiences = await expService.listExperiences(req.query);
        res.json(experiences);
    } catch (error) {
        next(error);
    }
});

export default router;