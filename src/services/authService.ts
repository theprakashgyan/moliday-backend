import bcrypt from 'bcrypt';
import { query } from '../db/index.js';

export const registerUser = async (email: string, password: string, role: 'user' | 'host') => {
    // 1. Hash password using bcrypt [cite: 67]
    const passwordHash = await bcrypt.hash(password, 10);

    // 2. Insert into DB [cite: 22, 25, 26, 28]
    const result = await query(
        'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id, email, role',
        [email, passwordHash, role]
    );

    return result.rows[0];
};

export const loginUser = async (email: string, password: string) => {
    // 1. Find user by email [cite: 22, 25]
    const result = await query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user) return null;

    // 2. Check password against hash 
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return null;

    // Return user without the sensitive password_hash [cite: 65]
    const { password_hash, ...userWithoutPassword } = user;
    return userWithoutPassword;
};