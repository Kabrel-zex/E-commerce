CREATE TABLE analytics_snapshots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vendor_id UUID NOT NULL,
    date DATE NOT NULL,
    period VARCHAR(20) NOT NULL,
    revenue NUMERIC(12,2),
    order_count INT,
    commission_amount NUMERIC(12,2),
    conversion_rate NUMERIC(10,4),
    total_product_views INT,
    new_customers INT
);
CREATE INDEX idx_analytics_vendor ON analytics_snapshots(vendor_id);
CREATE INDEX idx_analytics_date ON analytics_snapshots(date);
