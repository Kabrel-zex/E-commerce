CREATE TABLE media_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    original_filename VARCHAR(255) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    relative_path VARCHAR(500) NOT NULL,
    content_type VARCHAR(100),
    size BIGINT,
    uploader_id UUID,
    storage_type VARCHAR(50),
    status VARCHAR(50),
    created_at TIMESTAMP
);
CREATE INDEX idx_media_uploader ON media_files(uploader_id);
