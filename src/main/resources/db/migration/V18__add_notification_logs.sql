CREATE TABLE IF NOT EXISTS notification_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    type VARCHAR(50) NOT NULL,
    channel VARCHAR(50) NOT NULL,
    recipient VARCHAR(255),
    subject VARCHAR(255),
    status VARCHAR(50) NOT NULL,
    error_message TEXT,
    sent_at TIMESTAMP NOT NULL,
    metadata TEXT
);

CREATE INDEX IF NOT EXISTS idx_nl_user ON notification_logs (user_id);
CREATE INDEX IF NOT EXISTS idx_nl_type ON notification_logs (type);
CREATE INDEX IF NOT EXISTS idx_nl_status ON notification_logs (status);
CREATE INDEX IF NOT EXISTS idx_nl_sent_at ON notification_logs (sent_at DESC);
