-- Users Table [cite: 22]
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL, -- [cite: 25, 51]
    password_hash TEXT NOT NULL, -- [cite: 26]
    role TEXT CHECK (role IN ('admin', 'host', 'user')) NOT NULL, -- [cite: 28]
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- [cite: 30]
);

-- Experiences Table [cite: 31]
CREATE TABLE experiences (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL, -- [cite: 33]
    description TEXT, -- [cite: 34]
    location TEXT NOT NULL, -- [cite: 35]
    price INTEGER NOT NULL CHECK (price >= 0), -- [cite: 36]
    start_time TIMESTAMP NOT NULL, -- [cite: 37]
    created_by INTEGER REFERENCES users(id) ON DELETE CASCADE, -- [cite: 38, 53]
    status TEXT CHECK (status IN ('draft', 'published', 'blocked')) DEFAULT 'draft', -- [cite: 40, 77]
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- [cite: 41]
);

-- Bookings Table [cite: 42]
CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    experience_id INTEGER REFERENCES experiences(id) ON DELETE CASCADE, -- [cite: 45, 53]
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE, -- [cite: 46, 53]
    seats INTEGER NOT NULL CHECK (seats >= 1), -- [cite: 47, 52, 113]
    status TEXT CHECK (status IN ('confirmed', 'cancelled')) DEFAULT 'confirmed', -- [cite: 48]
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- [cite: 49]
    -- [cite: 110] Rule: One confirmed booking per user per experience
    UNIQUE(user_id, experience_id) 
);