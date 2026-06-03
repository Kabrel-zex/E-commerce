CREATE TABLE IF NOT EXISTS conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant1_id UUID NOT NULL,
    participant2_id UUID NOT NULL,
    active BOOLEAN DEFAULT true,
    last_message_at TIMESTAMP,
    created_at TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_conv_participant1 ON conversations (participant1_id);
CREATE INDEX IF NOT EXISTS idx_conv_participant2 ON conversations (participant2_id);

CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL,
    sender_id UUID NOT NULL,
    content TEXT NOT NULL,
    read BOOLEAN DEFAULT false,
    timestamp TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_msg_conversation ON messages (conversation_id);
CREATE INDEX IF NOT EXISTS idx_msg_sender ON messages (sender_id);
CREATE INDEX IF NOT EXISTS idx_msg_timestamp ON messages (timestamp);
