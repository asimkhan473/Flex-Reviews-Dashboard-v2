-- Create reviews database schema for the flex.
-- This script sets up the core tables for review management

-- Properties table to store property information
CREATE TABLE IF NOT EXISTS properties (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    place_id VARCHAR(255), -- Google Place ID for Google Reviews integration
    hostaway_listing_id INTEGER, -- Hostaway listing ID
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Reviews table to store all reviews from different sources
CREATE TABLE IF NOT EXISTS reviews (
    id SERIAL PRIMARY KEY,
    external_id VARCHAR(255) NOT NULL, -- ID from external source (Hostaway, Google, etc.)
    property_id INTEGER REFERENCES properties(id),
    source VARCHAR(50) NOT NULL, -- 'hostaway', 'google', etc.
    type VARCHAR(50) NOT NULL, -- 'guest-to-host', 'host-to-guest', 'google-review'
    status VARCHAR(50) NOT NULL DEFAULT 'pending', -- 'published', 'pending', 'rejected'
    overall_rating INTEGER, -- Rating out of 10 (normalized)
    review_text TEXT,
    guest_name VARCHAR(255),
    guest_email VARCHAR(255),
    submitted_at TIMESTAMP,
    is_selected BOOLEAN DEFAULT FALSE, -- Whether selected for public display
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(external_id, source) -- Prevent duplicate reviews from same source
);

-- Review categories table for detailed ratings
CREATE TABLE IF NOT EXISTS review_categories (
    id SERIAL PRIMARY KEY,
    review_id INTEGER REFERENCES reviews(id) ON DELETE CASCADE,
    category VARCHAR(100) NOT NULL, -- 'cleanliness', 'communication', etc.
    rating INTEGER NOT NULL, -- Rating out of 10
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Review selections table to track manager selections
CREATE TABLE IF NOT EXISTS review_selections (
    id SERIAL PRIMARY KEY,
    review_id INTEGER REFERENCES reviews(id) ON DELETE CASCADE,
    selected_by VARCHAR(255), -- Manager who made the selection
    selected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT -- Optional notes about why this review was selected
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_reviews_property_id ON reviews(property_id);
CREATE INDEX IF NOT EXISTS idx_reviews_source ON reviews(source);
CREATE INDEX IF NOT EXISTS idx_reviews_status ON reviews(status);
CREATE INDEX IF NOT EXISTS idx_reviews_is_selected ON reviews(is_selected);
CREATE INDEX IF NOT EXISTS idx_reviews_submitted_at ON reviews(submitted_at);
CREATE INDEX IF NOT EXISTS idx_review_categories_review_id ON review_categories(review_id);

-- Insert sample properties
INSERT INTO properties (name, address, place_id, hostaway_listing_id) VALUES
('2B N1 A - 29 Shoreditch Heights', '29 Shoreditch Heights, London, UK', 'ChIJN1t_tDeuEmsRUsoyG83frY4', 1001),
('1B S2 B - 15 Camden Lock', '15 Camden Lock, London, UK', 'ChIJdd4hrwug2jgRmSrV3Vo6llI', 1002),
('Studio W1 C - 8 Fitzrovia Square', '8 Fitzrovia Square, London, UK', 'ChIJqUWmph8FdkgRGHGqQSoVkgE', 1003)
ON CONFLICT DO NOTHING;
