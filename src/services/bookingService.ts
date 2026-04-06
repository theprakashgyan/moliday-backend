import { query } from '../db/index.js';

export const createBooking = async (experienceId: string, userId: number, seats: number) => {
    // 1. Check if experience is published [cite: 112]
    const expResult = await query('SELECT * FROM experiences WHERE id = $1', [experienceId]);
    const experience = expResult.rows[0];

    if (!experience || experience.status !== 'published') {
        throw { status: 400, code: "BAD_REQUEST", message: "Experience not available for booking" };
    }

    // 2. Rule: Hosts cannot book their own experiences 
    if (experience.created_by === userId) {
        throw { status: 403, code: "FORBIDDEN", message: "Hosts cannot book their own experiences" };
    }

    // 3. Prevent duplicate confirmed bookings 
    const existing = await query(
        "SELECT * FROM bookings WHERE user_id = $1 AND experience_id = $2 AND status = 'confirmed'",
        [userId, experienceId]
    );

    if (existing.rows.length > 0) {
        throw { status: 400, code: "DUPLICATE_BOOKING", message: "You already have a confirmed booking" };
    }

    const result = await query(
        'INSERT INTO bookings (experience_id, user_id, seats) VALUES ($1, $2, $3) RETURNING *',
        [experienceId, userId, seats]
    );

    return result.rows[0];
};