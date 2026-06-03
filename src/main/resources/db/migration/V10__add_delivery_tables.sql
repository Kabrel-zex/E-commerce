CREATE TABLE IF NOT EXISTS delivery_zones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    country VARCHAR(3),
    base_cost NUMERIC(12,2),
    cost_per_kg NUMERIC(12,2),
    free_shipping_threshold NUMERIC(12,2),
    estimated_days INT DEFAULT 5,
    active BOOLEAN DEFAULT true
);

CREATE INDEX IF NOT EXISTS idx_dz_country ON delivery_zones (country);

CREATE TABLE IF NOT EXISTS shipments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL,
    carrier VARCHAR(50) NOT NULL,
    tracking_number VARCHAR(100) UNIQUE,
    label_url TEXT,
    status VARCHAR(50) NOT NULL,
    from_city VARCHAR(100),
    to_city VARCHAR(100),
    weight NUMERIC(8,3),
    shipping_cost NUMERIC(12,2),
    estimated_delivery DATE,
    active BOOLEAN DEFAULT true,
    delivered BOOLEAN DEFAULT false,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_shipment_order ON shipments (order_id);
CREATE INDEX IF NOT EXISTS idx_shipment_tracking ON shipments (tracking_number);
CREATE INDEX IF NOT EXISTS idx_shipment_status ON shipments (status);

CREATE TABLE IF NOT EXISTS tracking_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shipment_id UUID NOT NULL,
    status VARCHAR(50) NOT NULL,
    location VARCHAR(100) NOT NULL,
    description TEXT,
    timestamp TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_te_shipment ON tracking_events (shipment_id);
CREATE INDEX IF NOT EXISTS idx_te_timestamp ON tracking_events (timestamp);
