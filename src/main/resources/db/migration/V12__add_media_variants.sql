CREATE TABLE IF NOT EXISTS media_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    media_id UUID NOT NULL,
    variant_type VARCHAR(50) NOT NULL,
    key VARCHAR(255) NOT NULL,
    url TEXT NOT NULL,
    width INT,
    height INT,
    size BIGINT,
    created_at TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_mv_media ON media_variants (media_id);
CREATE INDEX IF NOT EXISTS idx_mv_type ON media_variants (variant_type);
