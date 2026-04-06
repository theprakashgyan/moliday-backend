import { query } from '../db/index.js';

export const createExperience = async (data: any, userId: number) => {
    const { title, description, location, price, start_time } = data;

    // Rule: New experiences default to draft 
    const result = await query(
        `INSERT INTO experiences (title, description, location, price, start_time, created_by, status) 
     VALUES ($1, $2, $3, $4, $5, $6, 'draft') 
     RETURNING *`,
        [title, description, location, price, start_time, userId]
    );
    return result.rows[0];
};

export const updateExperienceStatus = async (id: string, status: 'published' | 'blocked') => {
    const result = await query(
        'UPDATE experiences SET status = $1 WHERE id = $2 RETURNING *',
        [status, id]
    );
    return result.rows[0];
};

export const getExperienceById = async (id: string) => {
    const result = await query('SELECT * FROM experiences WHERE id = $1', [id]);
    return result.rows[0];
};

export const listExperiences = async (filters: any) => {
    const { location, from, to, page = 1, limit = 10, sort = 'ASC' } = filters;
    const offset = (page - 1) * limit;

    let queryText = `SELECT * FROM experiences WHERE status = 'published'`; // 
    const params: any[] = [];

    // Filter by location [cite: 99]
    if (location) {
        params.push(`%${location}%`);
        queryText += ` AND location ILIKE $${params.length}`;
    }

    // Filter by start_time range [cite: 100]
    if (from && to) {
        params.push(from, to);
        queryText += ` AND start_time BETWEEN $${params.length - 1} AND $${params.length}`;
    }

    // Sort by start_time [cite: 102]
    queryText += ` ORDER BY start_time ${sort === 'DESC' ? 'DESC' : 'ASC'}`;

    // Pagination [cite: 101]
    params.push(limit, offset);
    queryText += ` LIMIT $${params.length - 1} OFFSET $${params.length}`;

    const result = await query(queryText, params);
    return result.rows;
};