CREATE TABLE IF NOT EXISTS conversation_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL,
    user_id UUID NOT NULL,
    display_name VARCHAR(120),
    avatar_url VARCHAR(255),
    role VARCHAR(20) NOT NULL,
    joined_at TIMESTAMP NOT NULL,
    last_read_at TIMESTAMP,
    muted BOOLEAN DEFAULT false,
    CONSTRAINT unique_conv_user UNIQUE (conversation_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_member_user ON conversation_members (user_id);
CREATE INDEX IF NOT EXISTS idx_member_conv ON conversation_members (conversation_id);
