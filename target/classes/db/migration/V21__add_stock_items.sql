CREATE TABLE IF NOT EXISTS stock_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL,
    variant_id UUID,
    vendor_id UUID NOT NULL,
    sku VARCHAR(100),
    total_stock INTEGER DEFAULT 0 NOT NULL,
    reserved INTEGER DEFAULT 0 NOT NULL,
    available INTEGER DEFAULT 0 NOT NULL,
    alert_threshold INTEGER DEFAULT 5 NOT NULL,
    is_below_alert BOOLEAN DEFAULT false NOT NULL,
    alert_sent BOOLEAN DEFAULT false NOT NULL,
    location VARCHAR(100),
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    CONSTRAINT uk_stock_product_variant UNIQUE (product_id, variant_id)
);

CREATE INDEX IF NOT EXISTS idx_stock_product_id ON stock_items (product_id);
CREATE INDEX IF NOT EXISTS idx_stock_vendor_id ON stock_items (vendor_id);
CREATE INDEX IF NOT EXISTS idx_stock_available ON stock_items (available);
CREATE INDEX IF NOT EXISTS idx_stock_low_alert ON stock_items (is_below_alert);
