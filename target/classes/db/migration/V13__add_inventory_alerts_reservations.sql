CREATE TABLE IF NOT EXISTS stock_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL,
    vendor_id UUID,
    alert_type VARCHAR(50) NOT NULL,
    message TEXT,
    resolved BOOLEAN DEFAULT false,
    resolved_at TIMESTAMP,
    created_at TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_sa_product ON stock_alerts (product_id);
CREATE INDEX IF NOT EXISTS idx_sa_vendor ON stock_alerts (vendor_id);
CREATE INDEX IF NOT EXISTS idx_sa_resolved ON stock_alerts (resolved);

CREATE TABLE IF NOT EXISTS stock_reservations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL,
    order_id UUID NOT NULL,
    quantity INT NOT NULL,
    active BOOLEAN DEFAULT true,
    expires_at TIMESTAMP,
    created_at TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_sr_product ON stock_reservations (product_id);
CREATE INDEX IF NOT EXISTS idx_sr_order ON stock_reservations (order_id);
CREATE INDEX IF NOT EXISTS idx_sr_expires ON stock_reservations (expires_at);
