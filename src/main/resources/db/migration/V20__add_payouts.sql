CREATE TABLE IF NOT EXISTS payouts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vendor_id UUID NOT NULL,
    shop_id UUID,
    amount DECIMAL(12,2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    status VARCHAR(50) NOT NULL,
    method VARCHAR(50),
    reference VARCHAR(255),
    period_start DATE,
    period_end DATE,
    failure_reason TEXT,
    created_at TIMESTAMP NOT NULL,
    processed_at TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_payout_vendor ON payouts (vendor_id);
CREATE INDEX IF NOT EXISTS idx_payout_status ON payouts (status);
