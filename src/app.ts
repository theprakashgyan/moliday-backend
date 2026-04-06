import express from 'express';
import { env } from './config.js';
import { pool } from './db/index.js';
import authRoutes from './routes/authRoutes.js';
import experienceRoutes from './routes/experienceRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();
app.use(express.json());

// 1. Logger Middleware (Part H - Option 2) [cite: 134]
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => console.log(`${req.method} ${req.path} ${res.statusCode} - ${Date.now() - start}ms`));
    next();
});

// 2. Health Check (Checks DB connectivity) [cite: 135]
app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ status: "ok", database: "connected" });
    } catch (e) {
        res.status(500).json({ status: "error", database: "disconnected" });
    }
});

// 3. Protected Routes
app.use('/auth', authRoutes);
app.use('/experiences', experienceRoutes);
app.use('/experiences', bookingRoutes); // This handles /experiences/:id/book

// 4. Global Error Handler (MUST BE LAST) 
app.use(errorHandler);

app.listen(env.PORT, () => {
    console.log(`🚀 Server running on http://localhost:${env.PORT}`);
});