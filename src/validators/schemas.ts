import { z } from 'zod';

export const signupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(['user', 'host']) // Admin cannot be self-assigned [cite: 60]
});

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string()
});

export const experienceSchema = z.object({
    title: z.string().min(3),
    description: z.string().optional(),
    location: z.string(),
    price: z.number().int().min(0),
    start_time: z.string().datetime() // Validates datetime format [cite: 37]
});

export const bookingSchema = z.object({
    seats: z.number().int().min(1) // seats >= 1 [cite: 52, 113]
});