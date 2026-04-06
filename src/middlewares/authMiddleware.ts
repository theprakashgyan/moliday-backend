import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config.js';

// Custom interface to attach user data to the request object
export interface AuthRequest extends Request {
    user?: { userId: number; role: string };
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1]; // Extract Bearer token [cite: 64]

    if (!token) {
        return res.status(401).json({
            error: { code: "UNAUTHENTICATED", message: "Authentication required" }
        });
    }

    try {
        // JWT must include userId and role [cite: 68]
        const decoded = jwt.verify(token, env.JWT_SECRET) as { userId: number; role: string };
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({
            error: { code: "UNAUTHENTICATED", message: "Invalid or expired token" }
        });
    }
};

export const requireRole = (...roles: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                error: { code: "FORBIDDEN", message: "You do not have permission" }
            });
        }
        next();
    };
};