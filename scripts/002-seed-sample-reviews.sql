-- Seed sample reviews data for testing
-- This script populates the database with sample review data

-- Insert sample reviews from Hostaway
INSERT INTO reviews (external_id, property_id, source, type, status, overall_rating, review_text, guest_name, submitted_at, is_selected) VALUES
('7453', 1, 'hostaway', 'host-to-guest', 'published', NULL, 'Shane and family are wonderful! Would definitely host again :)', 'Shane Finkelstein', '2020-08-21 22:45:14', FALSE),
('7454', 1, 'hostaway', 'guest-to-host', 'published', 9, 'Amazing stay! The apartment was spotless and the location was perfect. Host was very responsive and helpful throughout our stay.', 'Maria Rodriguez', '2023-09-15 14:30:22', TRUE),
('7455', 2, 'hostaway', 'guest-to-host', 'published', 8, 'Great property in a fantastic location. Minor issues with WiFi but overall excellent experience.', 'James Wilson', '2023-10-02 09:15:33', FALSE),
('7456', 3, 'hostaway', 'guest-to-host', 'published', 10, 'Absolutely perfect! Everything was exactly as described. Will definitely book again.', 'Sarah Chen', '2023-11-18 16:45:12', TRUE),
('7457', 1, 'hostaway', 'guest-to-host', 'pending', 6, 'Property was okay but had some maintenance issues. Hot water was inconsistent.', 'Michael Brown', '2023-12-01 11:20:45', FALSE)
ON CONFLICT (external_id, source) DO NOTHING;

-- Insert review categories for the reviews
INSERT INTO review_categories (review_id, category, rating) VALUES
-- Review 7453 categories
((SELECT id FROM reviews WHERE external_id = '7453' AND source = 'hostaway'), 'cleanliness', 10),
((SELECT id FROM reviews WHERE external_id = '7453' AND source = 'hostaway'), 'communication', 10),
((SELECT id FROM reviews WHERE external_id = '7453' AND source = 'hostaway'), 'respect_house_rules', 10),

-- Review 7454 categories
((SELECT id FROM reviews WHERE external_id = '7454' AND source = 'hostaway'), 'cleanliness', 10),
((SELECT id FROM reviews WHERE external_id = '7454' AND source = 'hostaway'), 'communication', 9),
((SELECT id FROM reviews WHERE external_id = '7454' AND source = 'hostaway'), 'location', 10),
((SELECT id FROM reviews WHERE external_id = '7454' AND source = 'hostaway'), 'value', 8),

-- Review 7455 categories
((SELECT id FROM reviews WHERE external_id = '7455' AND source = 'hostaway'), 'cleanliness', 9),
((SELECT id FROM reviews WHERE external_id = '7455' AND source = 'hostaway'), 'communication', 8),
((SELECT id FROM reviews WHERE external_id = '7455' AND source = 'hostaway'), 'location', 10),
((SELECT id FROM reviews WHERE external_id = '7455' AND source = 'hostaway'), 'value', 7),

-- Review 7456 categories
((SELECT id FROM reviews WHERE external_id = '7456' AND source = 'hostaway'), 'cleanliness', 10),
((SELECT id FROM reviews WHERE external_id = '7456' AND source = 'hostaway'), 'communication', 10),
((SELECT id FROM reviews WHERE external_id = '7456' AND source = 'hostaway'), 'location', 9),
((SELECT id FROM reviews WHERE external_id = '7456' AND source = 'hostaway'), 'value', 10),

-- Review 7457 categories
((SELECT id FROM reviews WHERE external_id = '7457' AND source = 'hostaway'), 'cleanliness', 7),
((SELECT id FROM reviews WHERE external_id = '7457' AND source = 'hostaway'), 'communication', 8),
((SELECT id FROM reviews WHERE external_id = '7457' AND source = 'hostaway'), 'location', 8),
((SELECT id FROM reviews WHERE external_id = '7457' AND source = 'hostaway'), 'value', 5)
ON CONFLICT DO NOTHING;

-- Insert review selections for selected reviews
INSERT INTO review_selections (review_id, selected_by, notes) VALUES
((SELECT id FROM reviews WHERE external_id = '7454' AND source = 'hostaway'), 'manager@flexliving.com', 'Excellent review highlighting cleanliness and location'),
((SELECT id FROM reviews WHERE external_id = '7456' AND source = 'hostaway'), 'manager@flexliving.com', 'Perfect rating showcasing property quality')
ON CONFLICT DO NOTHING;
