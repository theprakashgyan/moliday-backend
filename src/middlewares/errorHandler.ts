import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    const status = err.status || 500;

    // Strict assessment requirement: Consistent error shape [cite: 16]
    res.status(status).json({
        error: {
            code: err.code || "INTERNAL_SERVER_ERROR",
            message: err.message || "An unexpected error occurred",
            details: err.details || []
        }
    });
};