ALTER TABLE vendors
    ADD COLUMN IF NOT EXISTS is_approved BOOLEAN;

UPDATE vendors
SET is_approved = FALSE
WHERE is_approved IS NULL;

ALTER TABLE vendors
    ALTER COLUMN is_approved SET DEFAULT FALSE,
    ALTER COLUMN is_approved SET NOT NULL;

-- 1. Add the column allowing nulls temporarily if it doesn't exist yet
-- 2. Update existing rows to have a default value
UPDATE vendors SET is_approved = false WHERE is_approved IS NULL;
-- 3. Apply the NOT NULL constraint if your entity requires it
ALTER TABLE vendors ALTER COLUMN is_approved SET NOT NULL;
