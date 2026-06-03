ALTER TABLE vendors
    ADD COLUMN IF NOT EXISTS is_active BOOLEAN;

UPDATE vendors
SET is_active = TRUE
WHERE is_active IS NULL;

ALTER TABLE vendors
    ALTER COLUMN is_active SET DEFAULT TRUE;

ALTER TABLE vendors
    ALTER COLUMN is_active SET NOT NULL;
