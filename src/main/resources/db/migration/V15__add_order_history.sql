CREATE TABLE IF NOT EXISTS order_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL,
    status VARCHAR(50) NOT NULL,
    description TEXT,
    changed_by UUID,
    timestamp TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_oh_order ON order_history (order_id);
CREATE INDEX IF NOT EXISTS idx_oh_timestamp ON order_history (timestamp);
