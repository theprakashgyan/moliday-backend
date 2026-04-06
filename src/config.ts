import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

// Define a schema for your environment variables [cite: 15, 115]
const envSchema = z.object({
    PORT: z.string().default('3000'),
    DATABASE_URL: z.string().url(),
    JWT_SECRET: z.string().min(10), // Minimum length for security
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error("❌ Invalid environment variables:", parsed.error.format());
    process.exit(1); // Stop the app immediately
}

export const env = parsed.data;