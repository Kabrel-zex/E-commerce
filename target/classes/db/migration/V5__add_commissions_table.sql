CREATE TABLE commissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id UUID,
    vendor_id UUID,
    amount NUMERIC(12,2),
    rate NUMERIC(5,4),
    is_paid BOOLEAN NOT NULL DEFAULT FALSE,
    paid_at TIMESTAMP
);
CREATE INDEX idx_commission_vendor ON commissions(vendor_id);
CREATE INDEX idx_commission_transaction ON commissions(transaction_id);
