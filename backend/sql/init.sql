-- SQL setup script for lead management system
-- Run this file using psql or your favorite PostgreSQL client.

-- Create database if it does not already exist.
-- If you already created the database manually, skip the CREATE DATABASE command.
CREATE DATABASE lead_management;

\c lead_management;

CREATE TABLE IF NOT EXISTS leads (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  source VARCHAR(50) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Interested',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Example seed data (optional)
INSERT INTO leads (name, phone, source, status)
VALUES
  ('Maya Singh', '9876543210', 'WhatsApp', 'Interested'),
  ('Liam Patel', '9123456780', 'Call', 'Converted');
