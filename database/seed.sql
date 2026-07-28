-- SQL Seed Data for Dream Supreme Properties
-- Assumes database schema from schema.sql is already applied

-- 1. SEED USERS (AGENTS)
INSERT INTO users (id, name, email, role) VALUES
('agent_jane_doe', 'Jane Doe', 'jane.doe@dreamsupreme.co.za', 'agent'),
('agent_john_smith', 'John Smith', 'john.smith@dreamsupreme.co.za', 'agent')
ON CONFLICT (id) DO NOTHING;

-- 2. SEED PROPERTIES
INSERT INTO properties (
    id, 
    title, 
    description, 
    type, 
    status, 
    listing_type, 
    location, 
    features, 
    media, 
    bedrooms, 
    bathrooms, 
    garages, 
    size_sqm, 
    listing_price, 
    agent_id
) VALUES
(
    '00000000-0000-0000-0000-000000000001',
    'Skyline Penthouse, Sandton Central',
    'A rare full-floor penthouse above Sandton Central with panoramic city views, private lift access and a wrap-around entertainment terrace. Finished with Italian joinery, gas fireplace and staff quarters.',
    'apartment',
    'available',
    'sale',
    '{"province": "Gauteng", "city": "Johannesburg", "suburb": "Sandton Central", "streetAddress": "12 Maude Street", "coordinates": {"latitude": -26.1075, "longitude": 28.0567}}'::jsonb,
    '{"interior": ["Gas fireplace", "Staff accommodation"], "exterior": [], "outdoor": ["Rooftop pool"], "security": ["24/7 concierge", "Biometric security"], "ecoAndUtility": ["Backup power & water", "Fibre ready"], "parking": ["4 secure basement bays"], "petPolicy": "Subject to Approval"}'::jsonb,
    '{"photoUrls": ["/placeholder.jpg"]}'::jsonb,
    4,
    4,
    4,
    420,
    12500000.00,
    'agent_jane_doe'
),
(
    '00000000-0000-0000-0000-000000000002',
    'Ocean Terrace Villa, Camps Bay',
    'Architect-designed Atlantic Seaboard villa with uninterrupted ocean and mountain views, infinity pool and seamless indoor-outdoor living across three levels.',
    'house',
    'available',
    'sale',
    '{"province": "Western Cape", "city": "Cape Town", "suburb": "Camps Bay", "streetAddress": "8 Theresa Avenue", "coordinates": {"latitude": -33.9515, "longitude": 18.3807}}'::jsonb,
    '{"interior": ["Home cinema", "Wine cellar", "Underfloor heating"], "exterior": ["Infinity pool", "Landscaped garden"], "outdoor": ["Braai patio"], "security": ["Alarm system"], "ecoAndUtility": ["Solar & inverter system"], "parking": ["Double garage"], "petPolicy": "Yes"}'::jsonb,
    '{"photoUrls": ["/placeholder.jpg"]}'::jsonb,
    5,
    5,
    2,
    610,
    24900000.00,
    'agent_john_smith'
)
ON CONFLICT (id) DO NOTHING;
