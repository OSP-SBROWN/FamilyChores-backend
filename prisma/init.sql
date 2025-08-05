-- Database initialization script for Family Chores app
-- This script creates the necessary database structure

-- Create the chores database if it doesn't exist
-- (This is handled by the POSTGRES_DB environment variable)

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create timezone table
CREATE TABLE IF NOT EXISTS timezones (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create people table
CREATE TABLE IF NOT EXISTS people (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create chores table
CREATE TABLE IF NOT EXISTS chores (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    frequency VARCHAR(50),
    points INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create assignments table (many-to-many between chores and people)
CREATE TABLE IF NOT EXISTS assignments (
    id SERIAL PRIMARY KEY,
    chore_id INTEGER REFERENCES chores(id) ON DELETE CASCADE,
    person_id INTEGER REFERENCES people(id) ON DELETE CASCADE,
    timezone_id INTEGER REFERENCES timezones(id) ON DELETE SET NULL,
    assigned_date DATE DEFAULT CURRENT_DATE,
    completed_date DATE,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create chore_timezones table (many-to-many between chores and timezones)
CREATE TABLE IF NOT EXISTS chore_timezones (
    id SERIAL PRIMARY KEY,
    chore_id INTEGER REFERENCES chores(id) ON DELETE CASCADE,
    timezone_id INTEGER REFERENCES timezones(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(chore_id, timezone_id)
);

-- Insert sample timezones
INSERT INTO timezones (name, description) VALUES 
    ('Morning', 'Early morning tasks (6-10 AM)'),
    ('Afternoon', 'Afternoon tasks (12-4 PM)'),
    ('Evening', 'Evening tasks (6-10 PM)'),
    ('Weekend', 'Weekend-specific tasks')
ON CONFLICT (name) DO NOTHING;

-- Insert sample people
INSERT INTO people (name, email) VALUES 
    ('Parent 1', 'parent1@example.com'),
    ('Parent 2', 'parent2@example.com'),
    ('Child 1', 'child1@example.com'),
    ('Child 2', 'child2@example.com')
ON CONFLICT (email) DO NOTHING;

-- Insert sample chores
INSERT INTO chores (name, description, frequency, points) VALUES 
    ('Take out trash', 'Empty all trash bins and take to curb', 'weekly', 10),
    ('Load dishwasher', 'Load dirty dishes into dishwasher and start cycle', 'daily', 5),
    ('Vacuum living room', 'Vacuum the main living area', 'weekly', 15),
    ('Make beds', 'Make all beds in the house', 'daily', 5),
    ('Water plants', 'Water all indoor and outdoor plants', 'bi-weekly', 8),
    ('Clean bathroom', 'Clean toilets, sinks, and shower', 'weekly', 20)
ON CONFLICT DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_assignments_chore_id ON assignments(chore_id);
CREATE INDEX IF NOT EXISTS idx_assignments_person_id ON assignments(person_id);
CREATE INDEX IF NOT EXISTS idx_assignments_timezone_id ON assignments(timezone_id);
CREATE INDEX IF NOT EXISTS idx_chore_timezones_chore_id ON chore_timezones(chore_id);
CREATE INDEX IF NOT EXISTS idx_chore_timezones_timezone_id ON chore_timezones(timezone_id);
