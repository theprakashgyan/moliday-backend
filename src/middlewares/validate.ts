import { Request, Response, NextFunction } from 'express';
import { AnyZodObject } from 'zod';

export const validate = (schema: AnyZodObject) => (req: Request, res: Response, next: NextFunction) => {
    try {
        schema.parse(req.body);
        next();
    } catch (error: any) {
        // Returns 400 validation error with specific shape [cite: 118, 16]
        return res.status(400).json({
            error: {
                code: "VALIDATION_ERROR",
                message: "The data provided is invalid",
                details: error.errors
            }
        });
    }
};