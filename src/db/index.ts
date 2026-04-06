import { Pool } from 'pg';
import { env } from '../config.js'; // Use the validated env!

export const pool = new Pool({
    connectionString: env.DATABASE_URL,
});

export const query = (text: string, params?: any[]) => pool.query(text, params);