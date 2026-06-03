CREATE TABLE IF NOT EXISTS shop_themes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vendor_id UUID NOT NULL UNIQUE,
    primary_color VARCHAR(7),
    secondary_color VARCHAR(7),
    accent_color VARCHAR(7),
    logo_url TEXT,
    banner_url TEXT,
    font_family VARCHAR(100),
    custom_css TEXT,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_st_vendor ON shop_themes (vendor_id);
