-- SQL Relational Database DDL for Dream Supreme Properties

-- 1. USERS TABLE
CREATE TYPE user_role AS ENUM ('agent', 'admin');

CREATE TABLE users (
    id VARCHAR(128) PRIMARY KEY, -- Firebase Auth UID
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role user_role NOT NULL DEFAULT 'agent',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. CONTACTS TABLE
CREATE TYPE contact_type AS ENUM ('buyer', 'tenant', 'landlord', 'seller');

CREATE TABLE contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    type contact_type NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    notes TEXT,
    agent_id VARCHAR(128) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. PROPERTIES TABLE
CREATE TYPE property_type AS ENUM ('apartment', 'house', 'townhouse', 'commercial', 'land', 'farm');
CREATE TYPE property_status AS ENUM ('available', 'under_offer', 'rented', 'sold', 'off_market');

CREATE TABLE properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    
    -- Enums
    type property_type NOT NULL,
    status property_status NOT NULL DEFAULT 'available',
    listing_type VARCHAR(50) NOT NULL DEFAULT 'sale',
    
    -- JSONB Columns for deep structures
    location JSONB NOT NULL DEFAULT '{}'::jsonb,
    financials JSONB NOT NULL DEFAULT '{}'::jsonb,
    features JSONB NOT NULL DEFAULT '{"interior":[], "exterior":[], "security":[], "ecoAndUtility":[], "petPolicy":"Subject to Approval"}'::jsonb,
    media JSONB NOT NULL DEFAULT '{"photoUrls":[]}'::jsonb,

    -- Core Metrics
    bedrooms INT DEFAULT 0,
    bathrooms INT DEFAULT 0,
    garages INT DEFAULT 0,
    covered_parking INT DEFAULT 0,
    open_parking INT DEFAULT 0,
    size_sqm NUMERIC(10, 2),
    erf_size_sqm NUMERIC(10, 2),

    -- Extracted for fast querying
    listing_price NUMERIC(15, 2),
    rent_amount NUMERIC(15, 2),
    
    -- Meta & References
    owner_contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
    agent_id VARCHAR(128) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    virtual_phone_proxy VARCHAR(50),
    
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. DEALS TABLE
CREATE TYPE deal_type AS ENUM ('sale', 'rental', 'handover');
CREATE TYPE deal_status AS ENUM ('active', 'stalled', 'closed_won', 'closed_lost');

CREATE TABLE deals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    deal_type deal_type NOT NULL,
    stage VARCHAR(100) NOT NULL,
    status deal_status NOT NULL DEFAULT 'active',
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    property_address_snapshot TEXT NOT NULL,
    agent_id VARCHAR(128) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    primary_contact_id UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
    primary_contact_name_snapshot VARCHAR(255) NOT NULL,
    counterparty_contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
    value NUMERIC(15, 2) NOT NULL DEFAULT 0.00,
    target_close_date TIMESTAMPTZ,
    milestones JSONB NOT NULL DEFAULT '[]'::jsonb, -- Embedded array of milestone objects
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_activity_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. ACTIVITY_LOGS TABLE
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    author_id VARCHAR(128) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX idx_deals_kanban ON deals(agent_id, deal_type, updated_at DESC);
CREATE INDEX idx_deals_closing ON deals(agent_id, status, target_close_date);
CREATE INDEX idx_properties_agent ON properties(agent_id, status);
