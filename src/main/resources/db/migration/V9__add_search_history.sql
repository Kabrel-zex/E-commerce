CREATE TABLE IF NOT EXISTS search_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    query VARCHAR(500) NOT NULL UNIQUE,
    search_count INT NOT NULL DEFAULT 1,
    last_searched_at TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_search_history_query ON search_history (query);
CREATE INDEX IF NOT EXISTS idx_search_history_count ON search_history (search_count DESC);
